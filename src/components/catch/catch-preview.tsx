import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, animate, cubicBezier, motion, useMotionValue, usePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { products as baseProducts, type Product } from "@/data/products";
import { useLp, useProducts, useT } from "@/i18n/lang";
import { useBackToClose } from "@/hooks/nav";
import { useLenis } from "@/components/providers/smooth-scroll-provider";

type Ctx = { open: (slug: string) => void };
const PreviewCtx = createContext<Ctx>({ open: () => {} });
export const useCatchPreview = () => useContext(PreviewCtx);

/** Soft curve for UI fades and springs back. */
const EASE = [0.32, 0.72, 0, 1] as const;
/** The morph eases in gently, so its first frames are small steps out of the card (no jump), then settles softly. */
const MORPH = [0.45, 0, 0.15, 1] as const;
const OPEN = { duration: 0.55, ease: MORPH };
const CLOSE = { duration: 0.46, ease: MORPH };
const HERO_BG = "radial-gradient(120% 90% at 50% 20%, #ffffff 0%, #E1EFF7 55%, #C4DDEC 100%)";

const cardEl = (slug: string) => document.querySelector<HTMLElement>(`[data-card="${CSS.escape(slug)}"]`);

/** The card under the panel is hidden straight on the DOM, so no card re-renders on open/close. */
let hiddenCard: HTMLElement | null = null;
const hideCard = (slug: string | null) => {
  if (hiddenCard) hiddenCard.style.visibility = "";
  hiddenCard = slug ? cardEl(slug) : null;
  if (hiddenCard) hiddenCard.style.visibility = "hidden";
};

function useIsPhone() {
  const [phone, setPhone] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setPhone(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
}

/**
 * Wrap any area that shows catch cards. A tapped card morphs into a preview panel
 * (Netflix "more info" style): centred on desktop, an 88% sheet on phones,
 * with the page dimmed but still visible behind it.
 */
export function CatchPreviewProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const lenis = useLenis();
  const close = useCallback(() => setActive(null), []);
  const ctx = useMemo(() => ({ open: setActive }), []);
  useBackToClose(active !== null, close);
  useEffect(() => {
    if (active) lenis?.stop();
    else lenis?.start();
  }, [active, lenis]);

  const products = useProducts();
  const product = products.find((p) => p.slug === active) ?? null;

  return (
    <PreviewCtx.Provider value={ctx}>
      {children}
      <AnimatePresence onExitComplete={() => hideCard(null)}>
        {product && <Preview key="preview" product={product} onPick={setActive} onClose={close} />}
      </AnimatePresence>
    </PreviewCtx.Provider>
  );
}

/** {x:1,y:2},{x:3,y:4} -> {x:[1,3],y:[2,4]} */
const fromTo = <T extends Record<string, number>>(a: T, b: T) =>
  Object.fromEntries(Object.keys(a).map((k) => [k, [a[k], b[k]]])) as Record<keyof T, [number, number]>;

type Rect = { left: number; top: number; width: number; height: number };
type Shape = { box: Rect; hero: number; img: Rect; name: Rect; font: number; radius: number[]; body?: Rect };

const rect = (el: Element | null | undefined): Rect | null => {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, width: r.width, height: r.height };
};

/** Card geometry, or null if the card is gone or off screen (then we fade instead of morph). */
function cardShape(slug: string): Shape | null {
  const card = cardEl(slug);
  const box = rect(card?.querySelector("[data-card-body]"));
  const hero = rect(card?.querySelector("[data-card-hero]"));
  const img = rect(card?.querySelector("[data-card-hero] img"));
  const name = rect(card?.querySelector("[data-card-name]"));
  if (!box || !hero || !img || !name) return null;
  if (box.top + box.height < 0 || box.top > innerHeight || box.left + box.width < 0 || box.left > innerWidth) return null;
  return { box, hero: hero.height, img, name, font: 18, radius: [22, 22, 22, 22] };
}

function Preview({ product: p, onPick, onClose }: { product: Product; onPick: (slug: string) => void; onClose: () => void }) {
  const phone = useIsPhone();
  const reduce = useReducedMotion();
  const [isPresent, safeToRemove] = usePresence();
  const slugRef = useRef(p.slug);
  slugRef.current = p.slug;

  // real panel
  const panel = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const heroImg = useRef<HTMLImageElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const reveal = useRef<HTMLDivElement>(null); // body + close button: fade in after landing
  const closeBtn = useRef<HTMLButtonElement>(null);
  // morph layer: a stand-in that is the card at the start and the panel at the end
  const morph = useRef<HTMLDivElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const shellHero = useRef<HTMLDivElement>(null);
  const shellBody = useRef<HTMLDivElement | null>(null);
  const flyImg = useRef<HTMLImageElement>(null);
  const flyCardName = useRef<HTMLSpanElement>(null);
  const flyPanelName = useRef<HTMLSpanElement>(null);

  const y = useMotionValue(0); // phone drag

  const panelShape = (): Shape => {
    const t = title.current!;
    return {
      box: rect(panel.current)!,
      hero: hero.current!.getBoundingClientRect().height,
      img: rect(heroImg.current)!,
      name: rect(t)!,
      font: phone ? 30 : 38,
      radius: phone ? [28, 28, 0, 0] : [28, 28, 28, 28],
      body: rect(reveal.current)!,
    };
  };

  /** Run the stand-in from one shape to the other. Card <-> panel share photo, name and hero wash. */
  const runMorph = (card: Shape, pan: Shape, dir: "in" | "out") => {
    const T = dir === "in" ? OPEN : CLOSE;
    const [a, b] = dir === "in" ? [card, pan] : [pan, card];
    const m = morph.current!;
    m.style.display = "block";

    // photo sits at its panel size; card position is expressed as a transform (GPU only)
    const fi = flyImg.current!;
    Object.assign(fi.style, { left: `${pan.img.left}px`, top: `${pan.img.top}px`, width: `${pan.img.width}px`, height: `${pan.img.height}px` });
    const atCard = { x: card.img.left - pan.img.left, y: card.img.top - pan.img.top, scale: card.img.width / pan.img.width };

    // the two names cross-fade while travelling together
    const cn = flyCardName.current!;
    Object.assign(cn.style, { left: `${card.name.left}px`, top: `${card.name.top}px`, width: `${card.name.width}px`, fontSize: `${card.font}px` });
    const cnAtPanel = { x: pan.name.left - card.name.left, y: pan.name.top - card.name.top, scale: pan.font / card.font };
    const pn = flyPanelName.current!;
    Object.assign(pn.style, { left: `${pan.name.left}px`, top: `${pan.name.top}px`, width: `${pan.name.width}px`, fontSize: `${pan.font}px` });
    const pnAtCard = { x: card.name.left - pan.name.left, y: card.name.top - pan.name.top, scale: card.font / pan.font };

    // The shell is the union of card and panel, already at full size. A rounded clip-path
    // opens from the card's outline to the panel's: composited, no layout per frame.
    const U = {
      left: Math.min(card.box.left, pan.box.left),
      top: Math.min(card.box.top, pan.box.top),
      right: Math.max(card.box.left + card.box.width, pan.box.left + pan.box.width),
      bottom: Math.max(card.box.top + card.box.height, pan.box.top + pan.box.height),
    };
    const sh = shell.current!;
    Object.assign(sh.style, { left: `${U.left}px`, top: `${U.top}px`, width: `${U.right - U.left}px`, height: `${U.bottom - U.top}px` });

    // the pale-blue wash: panel-sized block, squeezed to the card's photo area by transform
    const hb = shellHero.current!;
    Object.assign(hb.style, {
      left: `${pan.box.left - U.left}px`,
      top: `${pan.box.top - U.top}px`,
      width: `${pan.box.width}px`,
      height: `${pan.hero}px`,
      transformOrigin: "0 0",
    });
    const heroAtCard = {
      x: card.box.left - pan.box.left,
      y: card.box.top - pan.box.top,
      scaleX: card.box.width / pan.box.width,
      scaleY: card.hero / pan.hero,
    };
    const heroAtPanel = { x: 0, y: 0, scaleX: 1, scaleY: 1 };

    // a copy of the details sits where it will land; the opening clip reveals it as it fades in
    shellBody.current?.remove();
    const ghost = reveal.current!.cloneNode(true) as HTMLDivElement;
    ghost.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
    const body = pan.body!;
    Object.assign(ghost.style, {
      position: "absolute",
      left: `${body.left - U.left}px`,
      top: `${body.top - U.top}px`,
      width: `${body.width}px`,
      transform: "none",
    });
    sh.append(ghost);
    shellBody.current = ghost;
    // One frame loop writes every piece from the same eased progress, so shell, wash, plate,
    // names and details can never drift apart. Transforms/opacity are composited; the clip only
    // repaints the plain shell.
    const d = T.duration * 1000;
    const ease = cubicBezier(...T.ease);
    const tf = (t: Record<string, number>) => `translate(${t.x}px, ${t.y}px) scale(${t.scaleX ?? t.scale}, ${t.scaleY ?? t.scale})`;
    const mix = (u: number, v: number, k: number) => u + (v - u) * k;
    const mixObj = (u: Record<string, number>, v: Record<string, number>, k: number) =>
      Object.fromEntries(Object.keys(u).map((key) => [key, mix(u[key], v[key], k)]));
    const seg = (t: number, from: number, len: number) => Math.min(1, Math.max(0, (t - from) / len));
    const zero = { x: 0, y: 0, scale: 1 };
    const inset = (s: Shape) => [s.box.top - U.top, U.right - (s.box.left + s.box.width), U.bottom - (s.box.top + s.box.height), s.box.left - U.left];
    const [kA, kB] = [inset(a), inset(b)];
    const [rA, rB] = [a.radius, b.radius];
    // progress 0 = card, 1 = panel
    const P = { hero: [heroAtCard, heroAtPanel], img: [atCard, zero], cn: [zero, cnAtPanel], pn: [pnAtCard, zero] } as const;

    const draw = (t: number) => {
      const lin = dir === "in" ? t : 1 - t; // time direction
      const k = dir === "in" ? ease(t) : 1 - ease(t); // card->panel amount
      // a/b are already ordered start -> end for this direction
      const box = kA.map((v, i) => mix(v, kB[i], ease(t)));
      const rad = rA.map((v, i) => mix(v, rB[i], ease(t)));
      sh.style.clipPath = `inset(${box.map((v) => v + "px").join(" ")} round ${rad.map((v) => v + "px").join(" ")})`;
      hb.style.transform = tf(mixObj(P.hero[0], P.hero[1], k));
      fi.style.transform = tf(mixObj(P.img[0], P.img[1], k));
      cn.style.transform = tf(mixObj(P.cn[0], P.cn[1], k));
      pn.style.transform = tf(mixObj(P.pn[0], P.pn[1], k));
      const nameX = dir === "in" ? seg(lin, 0.12, 0.55) : 1 - seg(1 - lin, 0.33, 0.55);
      cn.style.opacity = String(1 - nameX);
      pn.style.opacity = String(nameX);
      ghost.style.opacity = String(dir === "in" ? ease(seg(t, 0.4, 0.5)) : 1 - seg(t, 0, 0.35));
    };

    draw(0); // pre-roll: the stand-in looks exactly like the starting state
    return new Promise<void>((resolve) => {
      let start = 0;
      let frames = 0;
      const tick = (now: number) => {
        if (frames++ < 2) return requestAnimationFrame(tick); // let the browser prepare the layer first
        if (!start) start = now;
        const t = Math.min(1, (now - start) / d);
        draw(t);
        if (t < 1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
  };

  const showPanel = (morphed: boolean) => {
    panel.current!.style.visibility = "visible";
    if (morph.current) morph.current.style.display = "none";
    if (morphed) reveal.current!.style.opacity = "1";
    else animate(reveal.current!, { opacity: [0, 1], y: [14, 0] }, { duration: reduce ? 0 : 0.38, ease: EASE });
    animate(closeBtn.current!, { opacity: [0, 1], scale: [0.8, 1] }, { duration: reduce ? 0 : 0.3, ease: EASE });
    closeBtn.current?.focus({ preventScroll: true });
  };

  // Open
  useLayoutEffect(() => {
    const card = reduce ? null : cardShape(p.slug);
    if (!card) {
      // no visible card to grow from: rise in from below instead
      panel.current!.style.visibility = "visible";
      animate(panel.current!, { opacity: [0, 1] }, { duration: reduce ? 0 : 0.3 });
      if (!reduce) animate(y, [40, 0], OPEN);
      showPanel(false);
      return;
    }
    hideCard(p.slug);
    runMorph(card, panelShape(), "in").then(() => showPanel(true));
    // once on mount; "More like this" swaps content without re-morphing
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // "More like this" swap: un-hide the old card and fade the new details in.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    hideCard(null);
    animate(reveal.current!, { opacity: [0, 1], y: [10, 0] }, { duration: reduce ? 0 : 0.35, ease: EASE });
    animate(heroImg.current!, { opacity: [0, 1], scale: [0.92, 1] }, { duration: reduce ? 0 : 0.4, ease: EASE });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.slug]);

  // Close: the panel folds back into its card.
  useEffect(() => {
    if (isPresent) return;
    const card = reduce ? null : cardShape(slugRef.current);
    if (!card) {
      Promise.all([animate(panel.current!, { opacity: 0 }, { duration: reduce ? 0 : 0.25 }), reduce ? null : animate(y, y.get() + 40, CLOSE)]).then(
        () => safeToRemove?.(),
      );
      return;
    }
    const pan = panelShape();
    panel.current!.style.visibility = "hidden";
    hideCard(slugRef.current);
    runMorph(card, pan, "out").then(() => {
      morph.current && (morph.current.style.display = "none");
      hideCard(null);
      safeToRemove?.();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPresent]);

  // Dialog behaviour: Esc closes, Tab stays inside, focus returns to the card.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const a = f[0],
        z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      } else if (!panel.current.contains(document.activeElement)) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drag the photo area down to close (phones). Pointer events drive the y value directly.
  const dragStart = useRef<{ y: number; t: number } | null>(null);
  const drag = {
    onPointerDown: (e: React.PointerEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      dragStart.current = { y: e.clientY - y.get(), t: e.timeStamp };
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (!dragStart.current) return;
      const dy = e.clientY - dragStart.current.y;
      y.set(dy > 0 ? dy : dy * 0.15);
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (!dragStart.current) return;
      const dy = y.get();
      const v = dy / Math.max(1, e.timeStamp - dragStart.current.t);
      dragStart.current = null;
      if (dy > 120 || v > 0.6) onClose();
      else animate(y, 0, { type: "spring", stiffness: 500, damping: 40 });
    },
    onPointerCancel: () => {
      dragStart.current = null;
      animate(y, 0, { duration: 0.3, ease: EASE });
    },
  };

  const products = useProducts();
  const t = useT();
  const lp = useLp();
  // the enquiry form always receives the English name, so the export team can read it
  const enName = baseProducts.find((b) => b.slug === p.slug)?.name ?? p.name;
  const more = products.filter((m) => m.category === p.category && m.slug !== p.slug).slice(0, 6);
  const plateShadow = "0 18px 30px -10px rgba(10,61,92,0.4)";

  return createPortal(
    <>
      {/* plain dim, no blur: blur is the most expensive thing to animate on phones */}
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-[70] bg-deep/50 will-change-[opacity]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: reduce ? 0 : 0.42, ease: EASE } }}
        exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.4, ease: EASE } }}
      />

      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="catch-preview-title"
        // Lenis is paused while open and would swallow wheel/touch; let this panel scroll natively.
        data-lenis-prevent
        style={{ y, visibility: "hidden" }}
        className={
          phone
            ? "fixed inset-x-0 bottom-0 z-[71] flex h-[88svh] flex-col overflow-hidden rounded-t-[28px] bg-white outline-none"
            : "fixed inset-x-0 top-[6vh] z-[71] mx-auto flex max-h-[88vh] w-[min(760px,calc(100vw-48px))] flex-col overflow-hidden rounded-[28px] bg-white outline-none"
        }
      >
        {/* hero: plate on a sea-ice wash; on phones this area drags the sheet down */}
        <div ref={hero} {...(phone && !reduce ? drag : {})} className="preview-photo relative shrink-0 touch-none py-6" style={{ background: HERO_BG }}>
          {phone && <span aria-hidden="true" className="absolute left-1/2 top-2.5 h-1.5 w-11 -translate-x-1/2 rounded-full bg-deep/20" />}
          <img
            ref={heroImg}
            src={p.image}
            alt={p.name}
            decoding="async"
            className="mx-auto aspect-square h-[min(32svh,260px)] w-auto rounded-full object-cover"
            style={{ boxShadow: plateShadow }}
          />
          <button
            ref={closeBtn}
            type="button"
            data-close
            onClick={onClose}
            aria-label={t("Close", "关闭")}
            style={{ opacity: 0 }}
            className="btn-icon absolute right-4 top-4 h-11 w-11 rounded-full"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="preview-details min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-5 pb-8 md:px-9">
          <h2 ref={title} id="catch-preview-title" className="fish-name text-[30px] text-deep md:text-[38px]">
            {p.name}
          </h2>
          <div ref={reveal} style={{ opacity: 0 }} className="will-change-[transform,opacity]">
            <p className="mt-1.5 text-[15px] italic text-muted">{p.scientific}</p>
            <p className="mt-4 max-w-[60ch] text-[16px] text-deep">{p.description}</p>

            <h3 className="mt-6 text-sm font-semibold text-harbour">{t("Available as", "可供规格")}</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {p.forms.map((f) => (
                <li key={f} className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-deep shadow-[inset_0_0_0_1px_rgba(10,61,92,0.14)]">
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={lp(`/contact?product=${encodeURIComponent(enName)}`)} onClick={onClose} className="inline-flex h-12 items-center btn btn-primary px-7">
                {t(`Ask about ${p.name}`, `询价：${p.name}`)}
              </Link>
            </div>

            {more.length > 0 && (
              <section aria-labelledby="more-like-this" className="mt-9 border-t border-rule pt-6">
                <h3 id="more-like-this" className="headline text-[26px] text-deep">
                  {t("More like this", "同类产品")}
                </h3>
                <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
                  {more.map((m) => (
                    <li key={m.slug}>
                      <button type="button" onClick={() => onPick(m.slug)} className="group w-full rounded-2xl p-1.5 text-left transition-colors duration-200 hover:bg-ice">
                        <img
                          src={m.thumb}
                          width={200}
                          height={200}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="aspect-square w-full rounded-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-12 group-hover:scale-105"
                        />
                        <span className="fish-name mt-1.5 block truncate text-center text-[12.5px] text-deep">{m.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </motion.div>

      {/* morph stand-in: shares the card's and the panel's photo, name and wash, so start and end frames connect */}
      <div ref={morph} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[72]" style={{ display: "none" }}>
        <div ref={shell} className="fixed overflow-hidden bg-white will-change-[clip-path]">
          <div ref={shellHero} className="absolute will-change-transform" style={{ background: HERO_BG }} />
        </div>
        <img
          ref={flyImg}
          src={p.image}
          alt=""
          className="fixed rounded-full object-cover will-change-transform"
          style={{ transformOrigin: "0 0", boxShadow: plateShadow }}
        />
        <span ref={flyCardName} className="fish-name fixed block text-deep will-change-[transform,opacity]" style={{ transformOrigin: "0 0" }}>
          {p.name}
        </span>
        <span ref={flyPanelName} className="fish-name fixed block text-deep will-change-[transform,opacity]" style={{ transformOrigin: "0 0", opacity: 0 }}>
          {p.name}
        </span>
      </div>
    </>,
    document.body,
  );
}

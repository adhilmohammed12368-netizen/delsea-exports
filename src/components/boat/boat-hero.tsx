import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePrefersReducedMotion } from "@/hooks/nav";
import { Vallam } from "./vallam";
import { site } from "@/data/site";
import { useLp, useT } from "@/i18n/lang";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Deterministic sea texture so it looks the same on every load. */
function useSea() {
  return useMemo(() => {
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const W = 1000;
    const H = 4000;
    const foam: string[] = [];
    for (let i = 0; i < 120; i++) {
      const x = rnd() * W;
      const y = 200 + rnd() * (H - 260);
      const w = 22 + rnd() * 64;
      const o = (0.6 - (y / H) * 0.35).toFixed(2);
      foam.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q ${(w / 2).toFixed(0)} -9 ${w.toFixed(0)} 0" stroke="#fff" stroke-opacity="${o}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
    }
    const fish: string[] = [];
    for (let g = 0; g < 7; g++) {
      const cx = 120 + rnd() * 760;
      const cy = 1000 + rnd() * 2700;
      const dir = rnd() > 0.5 ? 1 : -1;
      const school: string[] = [];
      for (let k = 0; k < 9; k++) {
        const x = cx + (rnd() - 0.5) * 170;
        const y = cy + (rnd() - 0.5) * 90;
        school.push(`<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${dir} 1)" d="M0 0 q 13 -7 26 0 q -13 7 -26 0 Z M26 0 l 9 -6 v 12 Z" fill="#0A3D5C" fill-opacity=".22"/>`);
      }
      fish.push(`<g class="shoal" style="animation-duration:${(6 + rnd() * 5).toFixed(1)}s">${school.join("")}</g>`);
    }
    const shore =
      `<path d="M0 0 H1000 V118 Q 940 140 880 122 T 760 124 T 640 118 T 520 126 T 400 118 T 280 126 T 160 120 T 0 126 Z" fill="#F6F1E7"/>` +
      `<path d="M0 124 Q 60 146 120 128 T 240 130 T 360 126 T 480 132 T 600 124 T 720 132 T 840 126 T 1000 130 L1000 154 Q 940 172 880 154 T 760 156 T 640 152 T 520 158 T 400 152 T 280 156 T 160 152 T 0 156 Z" fill="#fff" fill-opacity=".95"/>`;
    return { W, H, sea: shore + foam.join(""), fish: fish.join("") };
  }, []);
}

const SEA_GRADIENT =
  "linear-gradient(180deg,#F6F1E7 0,#F6F1E7 3%,#CDE6EE 3.6%,#8CC4DC 9%,#4E9FC8 22%,#2483B7 40%,#0B6CA4 58%,#075A8E 76%,#064C7C 90%,#053F6B 100%)";

export function BoatHero() {
  const reduced = usePrefersReducedMotion();
  const t = useT();
  const lp = useLp();
  const { W, H, sea, fish } = useSea();
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const water = useRef<HTMLDivElement>(null);
  const shoals = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const boat = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduced || !hero.current || !boat.current) return;

      // 1. The sea flows past while the scene is held in place.
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: hero.current, start: "top top", end: "bottom bottom", scrub: 1.2 },
      });
      tl.to(water.current, { yPercent: -75 }, 0)
        .to(shoals.current, { yPercent: -60 }, 0)
        .to(intro.current, { autoAlpha: 0, y: -60, duration: 0.07 }, 0.2);
      // The two story lines take over the headline's place, so the screen is never empty.
      const [b1, b2] = gsap.utils.toArray<HTMLElement>(".beat", root.current);
      tl.fromTo(b1, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.28)
        .to(b1, { autoAlpha: 0, y: -40, duration: 0.06 }, 0.5)
        .fromTo(b2, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.57);
      // b2 stays up, so the sea scrolls away carrying text rather than empty water.
      tl.set({}, {}, 1);

      // 2. The boat: big in the scene, then it shrinks onto the rail and tracks page progress.
      const st = { hero: 0, page: 0 };
      // Eased copies of scroll progress: the boat glides after the scroll instead of snapping to it.
      const eased = { hero: 0, page: 0 };
      const heroST = ScrollTrigger.create({
        trigger: hero.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => (st.hero = s.progress),
      });
      const pageST = ScrollTrigger.create({
        trigger: hero.current,
        start: "bottom bottom",
        end: () => ScrollTrigger.maxScroll(window),
        onUpdate: (s) => (st.page = s.progress),
      });

      const boatEl = boat.current;
      const railEl = rail.current;
      const { clamp, interpolate } = gsap.utils;
      const shrinkEase = gsap.parseEase("sine.inOut");

      const render = (time: number) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const desk = vw >= 900;
        const f = 1 - Math.pow(0.91, gsap.ticker.deltaRatio(60)); // same feel at 60Hz or 120Hz
        eased.hero += (st.hero - eased.hero) * f;
        eased.page += (st.page - eased.page) * f;
        const s = shrinkEase(clamp(0, 1, (eased.hero - 0.72) / 0.28));
        const railTop = 104;
        const railBottom = vh - (desk ? 48 : 112);
        const bigX = vw * (desk ? 0.74 : 0.62);
        const bigY = vh * (desk ? 0.56 : 0.73);
        const smallX = vw - (desk ? 34 : 10);
        const smallY = interpolate(railTop, railBottom, eased.page);
        const x = interpolate(bigX, smallX, s);
        const y = interpolate(bigY, smallY, s);
        const k = interpolate(1, desk ? 0.11 : 0.13, s);
        const r = Math.sin(time * 1.1) * 2.2 * (1 - s) + Math.sin(time * 0.7) * 1.1;
        // Written directly: one composited transform per frame, centred on (x, y).
        boatEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${r.toFixed(2)}deg) scale(${k.toFixed(4)})`;
        if (railEl) railEl.style.opacity = s.toFixed(3);
      };
      gsap.ticker.add(render);
      return () => {
        gsap.ticker.remove(render);
        heroST.kill();
        pageST.kill();
      };
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <div ref={root}>
      <section
        ref={hero}
        aria-labelledby="hero-title"
        className={reduced ? "relative h-[100svh]" : "relative h-[200vh] md:h-[210vh]"}
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "#053F6B" }}>
          <div ref={water} className="absolute inset-x-0 top-0 h-[400svh] will-change-transform" style={{ background: SEA_GRADIENT }}>
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sea }} />
          </div>
          <div ref={shoals} className="absolute inset-x-0 top-0 h-[400svh] will-change-transform">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true" dangerouslySetInnerHTML={{ __html: fish }} />
          </div>

          <div ref={intro} className="wrap relative z-10 pt-[104px] md:pt-[140px]">
            <p data-reveal className="text-[15px] font-medium text-harbour">{t("Fresh from the Arabian Sea. Kochi, Kerala, since 2012.", "鲜自阿拉伯海。印度喀拉拉邦高知，始于 2012 年。")}</p>
            <h1 data-reveal id="hero-title" className="headline display-xl mt-3 max-w-[9ch] text-deep md:max-w-[11ch]">
              {t(site.tagline, site.taglineZh)}
            </h1>
            <p data-reveal className="mt-4 max-w-[32ch] text-[17px] text-deep">
              {t(
                "Frozen fish, shrimp and cephalopods for importers, distributors and kitchens in 29 countries.",
                "为 29 个国家的进口商、分销商和餐饮厨房供应冷冻鱼类、虾类和头足类海产品。",
              )}
            </p>
            <div data-reveal className="mt-6 hidden gap-3 md:flex">
              <Link to={lp("/contact")} className="inline-flex h-12 items-center btn btn-primary px-7">
                {t("Get a quote", "获取报价")}
              </Link>
              <Link to={lp("/products")} className="inline-flex h-12 items-center btn btn-light px-7">
                {t("See the catch", "查看产品")}
              </Link>
            </div>
          </div>

          {!reduced && (
            <>
              <div className="beat wrap invisible absolute inset-x-0 top-0 z-10 pt-[104px] md:pt-[140px]">
                <h2 className="headline display-xl max-w-[9ch] text-white [text-shadow:0_0.04em_0.1em_rgb(2_30_50/0.45)] md:max-w-[11ch]">{t("Out with the fleet", "随船出海")}</h2>
                <p className="mt-4 max-w-[30ch] text-[19px] font-semibold leading-snug text-white">{t("Licensed boats across the Arabian Sea, respecting the closed seasons that let stocks recover.", "持证渔船遍布阿拉伯海，严格遵守休渔期，让渔业资源得以恢复。")}</p>
              </div>
              <div className="beat wrap invisible absolute inset-x-0 top-0 z-10 pt-[104px] md:pt-[140px]">
                <h2 className="headline display-xl max-w-[9ch] text-white [text-shadow:0_0.04em_0.1em_rgb(2_30_50/0.45)] md:max-w-[11ch]">{t("Frozen within hours", "数小时内冷冻")}</h2>
                <p className="mt-4 max-w-[30ch] text-[19px] font-semibold leading-snug text-white">{t("Hand-graded at landing, then blast or IQF frozen so the catch arrives as fresh as it left.", "上岸即人工分级，随即速冻或 IQF 单冻，送达时依然如出海时般新鲜。")}</p>
              </div>
            </>
          )}

          {reduced && (
            <div className="absolute left-[62%] top-[73%] z-0 h-[42svh] -translate-x-1/2 -translate-y-1/2 md:left-[70%] md:top-[56%] md:h-[70svh]">
              <Vallam className="h-full w-auto" />
            </div>
          )}
        </div>
      </section>

      {!reduced && (
        <>
          <div
            ref={rail}
            aria-hidden="true"
            className="pointer-events-none fixed right-[9px] top-[104px] bottom-[112px] z-30 w-0 border-l-2 border-dashed border-[#A9D2EA] opacity-0 md:right-[33px] md:bottom-12"
          >
            <span className="absolute -bottom-2 -left-[7px] h-3 w-3 rounded-[3px] bg-[#A9D2EA]" />
          </div>
          <div
            ref={boat}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-30 h-[42svh] will-change-transform md:h-[74svh]"
            style={{ transform: "translate3d(-200vw, 0, 0)" }}
          >
            <Vallam className="h-full w-auto" />
          </div>
        </>
      )}
    </div>
  );
}

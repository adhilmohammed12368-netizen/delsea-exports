import { useEffect, useRef, type CSSProperties } from "react";
import { WhatsAppButton } from "./whatsapp-button";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronUp, FileText, Mail, MessageCircle } from "lucide-react";
import { useBackToClose, useFocusMode } from "@/hooks/nav";
import { site } from "@/data/site";
import { useLp, useT } from "@/i18n/lang";
import { WeChatGlyph, openWeChat } from "./wechat";
import { MenuIcon } from "./menu-icon";

/** Floating bottom bar on phones: "Get a quote" grows into the ways to reach us, plus the menu. */
export function MobileActionBar({
  menuOpen,
  onMenu,
  open,
  setOpen,
}: {
  menuOpen: boolean;
  onMenu: () => void;
  open: boolean;
  setOpen: (o: boolean | ((o: boolean) => boolean)) => void;
}) {
  const hidden = useFocusMode([]);
  const contact = useLocation().pathname.endsWith("/contact");
  const reduce = useReducedMotion();
  const t = { duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] as const };
  const box = useRef<HTMLDivElement>(null);
  const tr = useT();
  const lp = useLp();
  useBackToClose(open, () => setOpen(false));

  // Close on Esc, a tap outside, or scrolling away; move focus into the menu when it opens.
  useEffect(() => {
    if (!open) return;
    const y0 = window.scrollY;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onScroll = () => Math.abs(window.scrollY - y0) > 60 && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    const id = setTimeout(() => box.current?.querySelector<HTMLElement>("#quote-menu a")?.focus({ preventScroll: true }), 120);
    return () => {
      clearTimeout(id);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open, setOpen]);

  const row =
    "flex h-14 items-center gap-3 rounded-2xl px-4 text-[15px] font-semibold text-deep transition-colors duration-200 active:bg-ice";

  return (
    <motion.div
      initial={false}
      animate={{ y: hidden ? "170%" : "0%" }}
      transition={t}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className="phone-actions fixed inset-x-2.5 bottom-[calc(env(safe-area-inset-bottom)+10px)] z-40 md:hidden"
    >
      <motion.div
        ref={box}
        layout={!reduce}
        transition={t}
        className="rounded-[22px] bg-white/92 p-2 shadow-[0_12px_32px_-14px_rgba(10,61,92,0.45)] backdrop-blur-xl"
      >
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="quote-menu"
              key="menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={t}
              data-state="open"
              className="grid gap-0.5 overflow-hidden pb-2"
            >
              <Link to={lp("/contact")} onClick={() => setOpen(false)} className={`sheet-item ${row}`} style={{ "--i": 0 } as CSSProperties}>
                <FileText className="h-5 w-5 text-harbour" aria-hidden="true" />
                {tr("Enquiry form", "询价表单")}
              </Link>
              <a href={site.whatsappUrl} target="_blank" rel="noreferrer" className={`sheet-item ${row}`} style={{ "--i": 1 } as CSSProperties}>
                <MessageCircle className="h-5 w-5 text-harbour" aria-hidden="true" />
                WhatsApp {site.whatsapp}
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openWeChat();
                }}
                className={`sheet-item ${row} w-full text-left`}
                style={{ "--i": 2 } as CSSProperties}
              >
                <WeChatGlyph className="h-5 w-5 text-harbour" />
                {tr("WeChat", "微信")} {site.wechat}
              </button>
              <a href={`mailto:${site.email}`} className={`sheet-item ${row}`} style={{ "--i": 3 } as CSSProperties}>
                <Mail className="h-5 w-5 text-harbour" aria-hidden="true" />
                {site.email}
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="action-row flex items-center gap-1.5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={contact ? "name" : "quote-menu"}
            onClick={() => {
              if (contact) document.getElementById("name")?.focus();
              else setOpen((o) => !o);
            }}
            className="flex h-[52px] flex-1 items-center justify-center gap-2 btn btn-primary rounded-[18px] text-[16px]"
          >
            {tr("Get a quote", "获取报价")}
            {!contact && <ChevronUp
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-500 ease-[var(--ease-out)] motion-reduce:transition-none ${open ? "" : "rotate-180"}`}
            />}
          </button>
          <WhatsAppButton docked hide={menuOpen || open} />
          <button
            type="button"
            aria-label={menuOpen ? tr("Close menu", "关闭菜单") : tr("Open menu", "打开菜单")}
            aria-expanded={menuOpen}
            onClick={onMenu}
            className="btn-icon h-[52px] w-[52px] rounded-[18px]"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

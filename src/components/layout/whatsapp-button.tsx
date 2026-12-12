import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, X } from "lucide-react";
import { useBackToClose, useFocusMode } from "@/hooks/nav";
import { site } from "@/data/site";
import { useLang, useT } from "@/i18n/lang";
import { WECHAT_EVENT, WeChatGlyph, useCopy } from "./wechat";

/** WhatsApp's own glyph: the green bubble is what people recognise at a glance. */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.5 2 2.02 6.48 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.34A9.96 9.96 0 0 0 12.04 22C17.56 22 22 17.52 22 12S17.56 2 12.04 2Zm0 18.15c-1.5 0-2.98-.4-4.26-1.17l-.3-.18-3.03.8.8-2.95-.2-.31A8.13 8.13 0 0 1 3.87 12c0-4.5 3.66-8.16 8.17-8.16A8.16 8.16 0 0 1 20.17 12c0 4.5-3.66 8.15-8.13 8.15Z" />
    </svg>
  );
}

const fab =
  "group grid h-[52px] w-[52px] place-items-center rounded-full text-white shadow-[0_10px_24px_-10px_rgba(10,61,92,0.55)] outline-none transition-transform duration-300 ease-[var(--ease-out)] active:scale-95 focus-visible:ring-4 motion-reduce:transition-none md:h-[58px] md:w-[58px]";

/**
 * Floating WhatsApp and WeChat buttons. The visitor's likelier app sits lowest
 * (WeChat on the Chinese site). WeChat opens a card with the ID to copy, since
 * a website can't start a WeChat chat directly.
 * Phones: bottom right, just above the quote bar; they step aside while a menu
 * is open or the keyboard is up. Desktop: bottom right corner.
 */
export function WhatsAppButton({ hide = false, low = false }: { hide?: boolean; low?: boolean }) {
  const typing = useFocusMode([]);
  const reduce = useReducedMotion();
  const lang = useLang();
  const t = useT();
  const [card, setCard] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const weBtn = useRef<HTMLButtonElement>(null);
  const gone = (hide || typing) && !card;
  useBackToClose(card, () => setCard(false));

  useEffect(() => {
    const on = () => setCard(true);
    window.addEventListener(WECHAT_EVENT, on);
    return () => window.removeEventListener(WECHAT_EVENT, on);
  }, []);

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCard(false);
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setCard(false);
    document.addEventListener("keydown", onKey);
    // a tick later, so the tap that opened the card doesn't close it
    const id = window.setTimeout(() => {
      document.addEventListener("pointerdown", onDown);
      box.current?.querySelector<HTMLElement>("[data-copy-btn]")?.focus({ preventScroll: true });
    }, 80);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [card]);

  const close = () => {
    setCard(false);
    weBtn.current?.focus({ preventScroll: true });
  };

  const whatsapp = (
    <a
      key="wa"
      href={site.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={t(`Chat on WhatsApp, ${site.whatsapp}`, `WhatsApp 联系，${site.whatsapp}`)}
      title={t("Chat on WhatsApp", "WhatsApp 联系")}
      tabIndex={gone ? -1 : undefined}
      className={`${fab} bg-[#25D366] focus-visible:ring-[#25D366]/40`}
    >
      <WhatsAppGlyph className="h-[26px] w-[26px] transition-transform duration-300 group-hover:scale-110 md:h-7 md:w-7" />
    </a>
  );
  const wechat = (
    <button
      key="wc"
      ref={weBtn}
      type="button"
      onClick={() => setCard((c) => !c)}
      aria-expanded={card}
      aria-controls="wechat-card"
      aria-label={t("WeChat: show our ID", "微信：查看微信号")}
      title={t("WeChat", "微信")}
      tabIndex={gone ? -1 : undefined}
      className={`${fab} bg-[#07C160] focus-visible:ring-[#07C160]/40`}
    >
      <WeChatGlyph className="h-[26px] w-[26px] transition-transform duration-300 group-hover:scale-110 md:h-7 md:w-7" />
    </button>
  );

  return (
    <motion.div
      ref={box}
      initial={false}
      animate={{ opacity: gone ? 0 : 1, scale: gone ? 0.7 : 1 }}
      transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden={gone || undefined}
      style={{ pointerEvents: gone ? "none" : undefined, transformOrigin: "100% 100%" }}
      className={`fixed right-3.5 z-40 flex flex-col items-end gap-2.5 md:right-14 md:bottom-7 ${low ? "bottom-[calc(env(safe-area-inset-bottom)+16px)]" : "bottom-[calc(env(safe-area-inset-bottom)+92px)]"}`}
    >
      <AnimatePresence>
        {card && (
          <motion.div
            id="wechat-card"
            role="dialog"
            aria-labelledby="wechat-title"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "100% 100%" }}
            className="absolute right-0 bottom-full mb-3 w-[min(320px,calc(100vw-28px))] rounded-[22px] bg-white p-5 shadow-[inset_0_0_0_1px_rgba(10,61,92,0.08),0_24px_48px_-20px_rgba(10,61,92,0.5)]"
          >
            <WeChatCard onClose={close} />
          </motion.div>
        )}
      </AnimatePresence>
      {lang === "zh" ? [whatsapp, wechat] : [wechat, whatsapp]}
    </motion.div>
  );
}

function WeChatCard({ onClose }: { onClose: () => void }) {
  const t = useT();
  const [copied, copy] = useCopy(site.wechat);
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#07C160] text-white">
            <WeChatGlyph className="h-[22px] w-[22px]" />
          </span>
          <h2 id="wechat-title" className="text-[17px] font-bold text-deep">
            {t("Message us on WeChat", "添加我们的微信")}
          </h2>
        </div>
        <button type="button" onClick={onClose} aria-label={t("Close", "关闭")} className="-mt-1 -mr-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-deep/70 hover:bg-ice">
          <X aria-hidden="true" className="h-[18px] w-[18px]" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-ice px-4 py-3">
        <div className="min-w-0">
          <p className="text-[13px] text-muted">{t("WeChat ID", "微信号")}</p>
          <p data-copy={site.wechat} className="truncate text-[19px] font-bold tracking-[0.01em] text-deep select-all">
            {site.wechat}
          </p>
        </div>
        <button
          type="button"
          data-copy-btn
          onClick={copy}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[14px] bg-deep px-4 text-[14px] font-semibold text-white transition-transform duration-150 active:scale-95"
        >
          {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
          <span aria-live="polite">{copied ? t("Copied", "已复制") : t("Copy", "复制")}</span>
        </button>
      </div>

      <p className="mt-3 text-[14px] leading-relaxed text-deep/85">
        {t("In WeChat, tap + then Add Contacts, and paste the ID.", "在微信中点击右上角“＋”→“添加朋友”，粘贴微信号搜索即可。")}
      </p>
      <a
        href="weixin://"
        className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[14px] bg-[#07C160] text-[15px] font-semibold text-white [@media(pointer:fine)]:hidden"
      >
        {t("Open WeChat", "打开微信")}
      </a>
    </>
  );
}

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/data/site";
import { useT } from "@/i18n/lang";

/** Any part of the site can open the WeChat card (it lives with the floating buttons). */
export const WECHAT_EVENT = "delsea:wechat";
export const openWeChat = () => window.dispatchEvent(new Event(WECHAT_EVENT));

export function WeChatGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M9.1 3.5C4.9 3.5 1.5 6.4 1.5 10c0 2 1.1 3.9 2.9 5.1l-.7 2.3 2.7-1.4c.9.3 1.8.4 2.7.4h.4a5.7 5.7 0 0 1-.2-1.5c0-3.5 3.3-6.3 7.4-6.3h.4c-.6-2.9-3.8-5.1-7.9-5.1Zm-2.6 3.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm5.2 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
      <path d="M22.5 14.9c0-2.9-2.9-5.3-6.4-5.3s-6.4 2.4-6.4 5.3 2.9 5.3 6.4 5.3c.7 0 1.5-.1 2.2-.3l2.2 1.2-.6-1.9c1.6-1.1 2.6-2.6 2.6-4.3Zm-8.5-1a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7Zm4.2 0a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7Z" />
    </svg>
  );
}

/** Copy the ID; returns [copied, copy]. Falls back to selecting the text if the clipboard is blocked. */
export function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const r = document.createRange();
      const el = document.querySelector(`[data-copy="${CSS.escape(text)}"]`);
      if (el) {
        r.selectNodeContents(el);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(r);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return [copied, copy] as const;
}

/** "WeChat ID [copy]" for contact lists. */
export function WeChatId({ label, onBlue = false }: { label?: string; onBlue?: boolean }) {
  const t = useT();
  const [copied, copy] = useCopy(site.wechat);
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      {label && <span>{label}</span>}
      <span data-copy={site.wechat} className="font-semibold select-all">
        {site.wechat}
      </span>
      <button
        type="button"
        onClick={copy}
        className={`-my-2 inline-flex h-9 items-center gap-1 rounded-lg px-2 text-[13px] font-semibold transition-colors duration-200 ${onBlue ? "text-white hover:bg-white/10" : "text-cobalt hover:bg-ice"}`}
      >
        {copied ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
        <span aria-live="polite">{copied ? t("Copied", "已复制") : t("Copy", "复制")}</span>
      </button>
    </span>
  );
}

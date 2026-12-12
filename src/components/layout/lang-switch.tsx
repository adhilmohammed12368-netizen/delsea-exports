import { useLang, useSwitchLang } from "@/i18n/lang";

/**
 * EN / 中文 switch. Shows the language you'd switch to, written in that language,
 * so a visitor who can't read the current page can still find it.
 */
export function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const go = useSwitchLang();
  return (
    <button
      type="button"
      onClick={go}
      lang={lang === "zh" ? "en" : "zh-CN"}
      aria-label={lang === "zh" ? "Switch to English" : "切换到中文"}
      className={`inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-[14px] px-3 text-[15px] font-semibold text-deep transition-colors duration-200 hover:bg-ice active:bg-ice ${className}`}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className="h-[18px] w-[18px] text-harbour" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="10" cy="10" r="7.5" />
        <path d="M2.5 10h15M10 2.5c2.2 2.3 3.2 4.8 3.2 7.5S12.2 15.2 10 17.5M10 2.5C7.8 4.8 6.8 7.3 6.8 10s1 5.2 3.2 7.5" />
      </svg>
      {lang === "zh" ? "EN" : "中文"}
    </button>
  );
}

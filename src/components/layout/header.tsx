import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useScrollDirection } from "@/hooks/nav";
import { Logo } from "./logo";
import { useNav, NavItem } from "./nav-item";
import { LangSwitch } from "./lang-switch";
import { useLp, useT } from "@/i18n/lang";

type TitleState = { title: string | null; set: (t: string | null) => void };
const TitleCtx = createContext<TitleState>({ title: null, set: () => {} });

export function TitleProvider({ children }: { children: ReactNode }) {
  const [title, set] = useState<string | null>(null);
  return <TitleCtx.Provider value={{ title, set }}>{children}</TitleCtx.Provider>;
}

/** A page's big title. Once it scrolls under the header, the header shows `compact`. */
export function PageTitle({
  compact,
  className = "",
  children,
}: {
  compact: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { set } = useContext(TitleCtx);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting ? null : compact), {
      rootMargin: "-84px 0px 0px 0px",
    });
    io.observe(el);
    return () => {
      io.disconnect();
      set(null);
    };
  }, [compact, set]);
  return (
    <h1 ref={ref} className={className}>
      {children}
    </h1>
  );
}

export function Header({ pinned }: { pinned: boolean }) {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#ffffff" : "#050b10");
    setDark(!dark);
    try { localStorage.setItem("delsea-theme", next); } catch { /* Keep the in-page choice. */ }
  }
  const hidden = useScrollDirection() && !pinned;
  const reduce = useReducedMotion();
  const { title } = useContext(TitleCtx);
  const nav = useNav();
  const lp = useLp();
  const tr = useT();
  const label = dark ? tr("Switch to light mode", "切换到浅色模式") : tr("Switch to dark mode", "切换到深色模式");
  const switcher = (
    <button type="button" onClick={toggleTheme} title={label} aria-label={label}
      className="theme-switch grid size-11 shrink-0 place-items-center rounded-full text-harbour hover:bg-ice focus-visible:outline-2">
      {dark ? <Sun size={20} aria-hidden /> : <Moon size={19} aria-hidden />}
    </button>
  );
  const t = { duration: reduce ? 0 : 0.25, ease: [0.2, 0.8, 0.2, 1] as const };

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-140%" : "0%" }}
      transition={t}
      className="fixed inset-x-2.5 top-[calc(env(safe-area-inset-top)+10px)] z-40 mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-[18px] bg-white/88 py-2 pl-3.5 pr-2 shadow-[0_6px_24px_-14px_rgba(10,61,92,0.35)] backdrop-blur-xl md:pr-2.5"
    >
      <div className="flex min-w-0 items-center gap-3">
        <NavItem to={lp("/")} aria-label={tr("Delsea Exports, home", "Delsea Exports 首页")} className="shrink-0 rounded-lg">
          <Logo />
        </NavItem>
        <AnimatePresence>
          {title && (
            <motion.span
              key={title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={t}
              aria-hidden="true"
              className="headline truncate border-l border-rule pl-3 text-[22px] text-harbour max-[500px]:hidden md:hidden"
            >
              {title}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="mobile-tools flex shrink-0 items-center md:hidden">
        <NavItem to={lp("/featured")} className="mobile-featured inline-flex h-11 items-center px-2 text-sm font-semibold text-harbour">
          {tr("Featured", "精选")}
        </NavItem>
        {switcher}
        <LangSwitch />
      </div>

      <nav aria-label={tr("Main", "主导航")} className="hidden items-center gap-1 md:flex md:max-lg:gap-0 md:max-lg:[&>a]:px-1.5 md:max-lg:[&>a]:text-[13px] md:max-lg:[&>button]:px-1">
        {nav.map((i) => (
          <NavItem
            key={i.to}
            to={i.to}
            className="relative rounded-lg px-3 py-2.5 text-[15px] font-medium text-deep/80 transition-colors duration-200 after:absolute after:inset-x-3 after:bottom-1 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-cobalt after:transition-transform after:duration-300 after:ease-[var(--ease-out)] hover:text-deep hover:after:scale-x-100 aria-[current=page]:text-cobalt aria-[current=page]:after:scale-x-100"
          >
            {i.label}
          </NavItem>
        ))}
        <LangSwitch className="ml-1" />
        {switcher}
        <Link
          to={lp("/contact")}
          className="ml-1 inline-flex h-11 items-center btn btn-primary px-6 text-[15px]"
        >
          {tr("Get a quote", "获取报价")}
        </Link>
      </nav>
    </motion.header>
  );
}

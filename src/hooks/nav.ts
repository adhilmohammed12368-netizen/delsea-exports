import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { stripLang } from "@/i18n/lang";

/** True while the visitor is scrolling down (past the first 80px). */
export function useScrollDirection(threshold = 8) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const d = y - last;
        if (Math.abs(d) > threshold) {
          setHidden(d > 0 && y > 80);
          last = y;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return hidden;
}

/** Android back / iOS swipe-back closes an open overlay instead of leaving the page. */
export function useBackToClose(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    window.history.pushState({ ...window.history.state, overlay: true }, "");
    const onPop = () => close();
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      if (window.history.state?.overlay) window.history.back();
    };
    // close is intentionally not a dependency: it changes identity every render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}

const FIELD = "input, textarea, select, [contenteditable]";

/** True on focus-mode routes, or while a form field has focus (keyboard open). */
export function useFocusMode(routes: string[] = ["/contact"]) {
  const { pathname } = useLocation();
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const onIn = (e: FocusEvent) => setTyping(!!(e.target as Element | null)?.matches?.(FIELD));
    const onOut = (e: FocusEvent) =>
      setTyping(!!(e.relatedTarget as Element | null)?.matches?.(FIELD));
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);
  const path = stripLang(pathname);
  return typing || routes.some((r) => path.startsWith(r));
}

/** A filter kept in the URL, so Back and shared links remember it. */
export function useUrlFilter<T extends string>(key: string, fallback: T, allowed: readonly T[]) {
  const [params, setParams] = useSearchParams();
  const raw = params.get(key) as T | null;
  const value = raw && allowed.includes(raw) ? raw : fallback;
  const set = (v: T) => {
    const next = new URLSearchParams(params);
    if (v === fallback) next.delete(key);
    else next.set(key, v);
    setParams(next, { replace: true });
  };
  return [value, set] as const;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

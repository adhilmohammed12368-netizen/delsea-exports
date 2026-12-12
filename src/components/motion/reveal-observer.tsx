import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Adds .is-in to [data-animate] elements as they scroll into view.
 * Watches <main> for new elements (lazy pages, filtered lists) so they animate too.
 */
export function RevealObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-anim");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const scan = () => document.querySelectorAll("[data-animate]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const main = document.getElementById("main");
    const mo = new MutationObserver(scan);
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}

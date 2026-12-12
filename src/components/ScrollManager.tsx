import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { useScrollTo } from "@/components/providers/smooth-scroll-provider";

const KEY = "delsea-scroll";

/** New page → top. Back/Forward → where you were. Filter changes (REPLACE) → stay put. */
export function ScrollManager() {
  const loc = useLocation();
  const type = useNavigationType();
  const scrollTo = useScrollTo();
  const saved = useRef<Record<string, number>>({});

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    try {
      saved.current = JSON.parse(sessionStorage.getItem(KEY) || "{}");
    } catch {
      saved.current = {};
    }
  }, []);

  useEffect(() => {
    let id = 0;
    const onScroll = () => {
      cancelAnimationFrame(id);
      id = requestAnimationFrame(() => {
        saved.current[loc.key] = window.scrollY;
        try {
          sessionStorage.setItem(KEY, JSON.stringify(saved.current));
        } catch {
          /* storage unavailable: positions still kept in memory */
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, [loc.key]);

  useLayoutEffect(() => {
    if (type === "REPLACE") return;
    if (loc.hash) {
      document.getElementById(loc.hash.slice(1))?.scrollIntoView();
      return;
    }
    scrollTo(type === "POP" ? (saved.current[loc.key] ?? 0) : 0, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.key]);

  return null;
}

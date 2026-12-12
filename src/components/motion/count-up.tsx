import { useEffect, useRef, useState } from "react";

/** Counts from 0 to `to` once it scrolls into view (1.4s, eased). Static under reduced motion. */
export function CountUp({ to, duration = 1400 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? to : 0,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || n === to) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        setN(Math.round(to * (1 - Math.pow(2, -10 * p))));
        if (p < 1) raf = requestAnimationFrame(tick);
        else setN(to);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // run once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={ref} className="tabular-nums" aria-label={String(to)}>
      <span aria-hidden="true">{n}</span>
    </span>
  );
}

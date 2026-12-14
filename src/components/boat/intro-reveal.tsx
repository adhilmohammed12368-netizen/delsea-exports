import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "@/components/providers/smooth-scroll-provider";
import logo from "@/assets/web/delsea-logo.webp";

const KEY = "delsea-intro-seen";

function shouldPlay() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/**
 * First visit per session: the red D appears, eases left as "Delsea Exports" slides in
 * toward it, then the white panel lifts and the hero type rises. ~4.7s, then gone.
 */
export function IntroReveal() {
  const [play, setPlay] = useState(shouldPlay);
  const root = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  // Lenis is created after this mounts; hold it still until the intro is done.
  useEffect(() => {
    if (play) lenis?.stop();
    else lenis?.start();
  }, [play, lenis]);

  useGSAP(
    () => {
      if (!play || !root.current) return;
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* storage unavailable: intro may replay, which is harmless */
      }
      document.documentElement.style.overflow = "hidden";
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(items, { autoAlpha: 0, y: 70 });

      const done = () => {
        document.documentElement.style.overflow = "";
        setPlay(false);
      };

      // Centre the logo alone first: shift it right by half the lockup's extra width.
      const word = root.current.querySelector<HTMLElement>(".intro-word");
      const shift = word ? (word.offsetWidth + 16) / 2 : 0;

      gsap
        .timeline({ onComplete: done, defaults: { ease: "expo.inOut" } })
        .fromTo(".intro-logo", { x: shift, scale: 0.8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.7, ease: "expo.out" })
        // Logo eases left as the name glides in from the right to meet it.
        .to(".intro-logo", { x: 0, duration: 1.1 }, "-=0.15")
        // Same curve as the logo but a longer path, so the name always stays to its right.
        .fromTo(".intro-text", { x: shift + 70, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.1 }, "<")
        .to(".intro-lockup", { autoAlpha: 0, y: -24, duration: 0.5, ease: "power2.in" }, "+=1.3")
        .to(root.current, { yPercent: -100, duration: 1 }, "-=0.25")
        .to(items, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.09 }, "-=0.55");

      return () => {
        document.documentElement.style.overflow = "";
        gsap.set(items, { clearProps: "opacity,visibility,transform" });
      };
    },
    { scope: root, dependencies: [play] },
  );

  if (!play) return null;
  return (
    <div ref={root} aria-hidden="true" className="fixed inset-0 z-[60] grid place-items-center bg-white">
      <div className="intro-lockup flex items-center gap-4">
        <img src={logo} alt="" className="intro-logo relative z-10 h-20 w-auto opacity-0 md:h-24" />
        <span className="intro-word block">
          <span className="intro-text flex flex-col leading-none opacity-0">
            <span className="headline text-[56px] tracking-[0.04em] text-deep md:text-[68px]">Delsea</span>
            <span className="mt-1 text-[17px] font-semibold tracking-[0.08em] text-harbour md:text-[20px]">Exports</span>
          </span>
        </span>
      </div>
    </div>
  );
}

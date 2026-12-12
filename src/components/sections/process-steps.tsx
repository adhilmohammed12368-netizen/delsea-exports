import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processStages } from "@/data/site";
import { useLang, useStages, useT } from "@/i18n/lang";
import { ZH_COLD_WHERE } from "@/i18n/zh";
import catchImg from "@/assets/web/process/catch.webp";
import gradeImg from "@/assets/web/process/selection.webp";
import processImg from "@/assets/web/process/processing.webp";
import freezeImg from "@/assets/web/process/freezing.webp";
import inspectImg from "@/assets/web/process/quality.webp";
import packImg from "@/assets/web/process/packing.webp";
import shipImg from "@/assets/web/process/export.webp";

const IMAGES = [catchImg, gradeImg, processImg, freezeImg, inspectImg, packImg, shipImg];

/**
 * Temperature at each step, in °C, with what it measures.
 * Typical industry figures. TODO: confirm with Delsea before launch.
 */
const COLD = [
  { t: 28, where: "Sea surface" },
  { t: 0, where: "On flake ice" },
  { t: 4, where: "Processing room" },
  { t: -40, where: "Blast freezer" },
  { t: -18, where: "Product core" },
  { t: -18, where: "Cold store" },
  { t: -18, where: "Reefer container" },
];
const N = processStages.length;

/** Step names, bodies and "where" labels in the visitor's language. */
function useCold() {
  const lang = useLang();
  const stages = useStages();
  const tr = useT();
  const where = (i: number) => (lang === "zh" ? ZH_COLD_WHERE[i] : COLD[i].where);
  const stepOf = (i: number) => tr(`Step ${i + 1} of ${N}`, `第 ${i + 1} 步，共 ${N} 步`);
  const title = tr("Catch to container", "从渔获到集装箱");
  return { stages, where, stepOf, tr, title };
}
const fmt = (t: number) => `${t < 0 ? "−" : ""}${Math.abs(Math.round(t))}°C`;

/**
 * Temperature for scroll progress 0…1. Each step starts at its own temperature and
 * keeps moving toward the next one as you scroll, so the number never sits still.
 */
function tempAt(p: number) {
  const pos = Math.min(N, Math.max(0, p * N)); // step k spans k/N … (k+1)/N
  const k = Math.min(N - 1, Math.floor(pos));
  const f = pos - k;
  const a = COLD[k].t;
  const b = COLD[Math.min(N - 1, k + 1)].t;
  return a + (b - a) * f;
}
/** 0 at sea temperature, 1 at freezer temperature. */
const coldness = (t: number) => Math.min(1, Math.max(0, (28 - t) / 46));

/**
 * Catch to container, told as the cold chain: the section pins while a giant
 * temperature falls from the sea to the freezer, frost creeps down, and each
 * step's photo cross-fades in.
 */
export function ProcessSteps() {
  const reduce = useReducedMotion();
  return reduce ? <ProcessList /> : <ColdChain />;
}

function ColdChain() {
  const wrap = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let last = -1;
    const shown = { v: COLD[0].t };
    const draw = () => {
      if (num.current) num.current.textContent = fmt(shown.v);
      scene.current?.style.setProperty("--cold", coldness(shown.v).toFixed(3));
    };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress: p }) => {
        // the shown number chases the scroll's temperature, so it always runs through
        // every degree on the way (28, 27, 26 … 0) even after a fast flick
        gsap.to(shown, { v: tempAt(p), duration: 0.9, ease: "power3.out", overwrite: true, onUpdate: draw });
        if (fill.current) fill.current.style.transform = `scaleX(${p})`;
        const k = Math.min(N - 1, Math.floor(p * N));
        if (k !== last) {
          last = k;
          setStep(k);
        }
      },
    });
    return () => {
      st.kill();
      gsap.killTweensOf(shown);
    };
  }, []);

  const { stages, where, stepOf, title } = useCold();
  const s = stages[step];

  return (
    <section aria-labelledby="process-title" className="bg-ice">
      {/* screen readers get the whole sequence at once; the pinned scene is visual */}
      <ProcessListSr />
      <div ref={wrap} className="relative h-[560svh] md:h-[620vh]">
        <div
          ref={scene}
          aria-hidden="true"
          style={{ "--cold": 0 } as CSSProperties}
          className="sticky top-0 flex h-svh flex-col overflow-hidden pt-[84px] pb-[88px] md:pt-[104px] md:pb-10"
        >
          {/* frost: creeps down from the top as it gets colder */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[70%] origin-top"
            style={{
              transform: "scaleY(var(--cold))",
              background: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 35%, rgba(234,246,253,0) 100%)",
            }}
          />
          <div className="frost-grain pointer-events-none absolute inset-x-0 top-0 h-[55%]" style={{ opacity: "calc(var(--cold) * 0.9)" }} />

          <div className="wrap relative flex min-h-0 flex-1 flex-col md:grid md:grid-cols-[1.05fr_1fr] md:items-center md:gap-12">
            <div className="flex flex-col">
              <p className="headline text-[28px] text-deep md:text-[34px]">{title}</p>
              <span
                ref={num}
                className="headline headline-3d mt-1 text-[clamp(92px,30vw,124px)] leading-[0.9] tabular-nums md:mt-4 md:text-[clamp(150px,15vw,230px)]"
                style={{ color: "color-mix(in oklab, #02669E calc((1 - var(--cold)) * 100%), #0A3D5C)" }}
              >
                {fmt(COLD[0].t)}
              </span>
              <p key={`w${step}`} className="cold-swap text-[15px] font-semibold text-harbour md:text-[17px]">
                {where(step)}
              </p>
              <div key={`t${step}`} className="cold-swap mt-3 hidden md:block">
                <p className="text-sm font-semibold text-muted">
                  {stepOf(step)}
                </p>
                <h3 className="headline mt-1 text-[48px] leading-[0.95] text-deep">{s.title}</h3>
                <p className="mt-2 max-w-[38ch] text-[17px] text-deep">{s.body}</p>
              </div>
            </div>

            {/* photo stack: the current step fades and settles in over the last */}
            <div className="relative mt-4 min-h-0 flex-1 md:mt-0 md:aspect-[4/5] md:max-h-[62vh] md:flex-none">
              {IMAGES.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full rounded-[24px] object-cover shadow-[0_24px_50px_-28px_rgba(10,61,92,0.6)] transition-[opacity,scale] duration-700 ease-[var(--ease-out)]"
                  style={{ opacity: i === step ? 1 : 0, scale: i === step ? "1" : i < step ? "0.96" : "1.04" }}
                />
              ))}
              {/* phone: step text over the foot of the photo */}
              <div
                key={`m${step}`}
                className="cold-swap absolute inset-x-0 bottom-0 rounded-b-[24px] bg-gradient-to-t from-deep/85 via-deep/50 to-transparent p-4 pt-12 text-white md:hidden"
              >
                <p className="text-[13px] font-semibold text-white/80">
                  {stepOf(step)}
                </p>
                <h3 className="headline text-[34px] leading-[0.95]">{s.title}</h3>
                <p className="mt-1 text-[14px] leading-snug">{s.body}</p>
              </div>
            </div>
          </div>

          {/* step rail */}
          <div className="wrap relative mt-4 md:mt-8">
            <div className="h-1 overflow-hidden rounded-full bg-deep/10">
              <div ref={fill} className="h-full origin-left scale-x-0 rounded-full bg-harbour" />
            </div>
            <ol className="mt-2.5 hidden grid-cols-7 md:grid">
              {stages.map((x, i) => (
                <li
                  key={x.title}
                  className={`text-[14px] font-semibold transition-colors duration-300 ${i === step ? "text-deep" : i < step ? "text-harbour" : "text-muted/70"}`}
                >
                  {x.title}
                </li>
              ))}
            </ol>
            <ol className="mt-2 flex justify-between md:hidden">
              {stages.map((x, i) => (
                <li key={x.title} className={`h-2 w-2 rounded-full transition-colors duration-300 ${i <= step ? "bg-harbour" : "bg-deep/15"}`} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessListSr() {
  const { stages, where, title } = useCold();
  return (
    <div className="sr-only">
      <h2 id="process-title">{title}</h2>
      <ol>
        {stages.map((s, i) => (
          <li key={s.title}>
            {s.title}: {s.body} ({where(i)}, {fmt(COLD[i].t)})
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Reduced motion: a plain numbered list with the temperatures. */
function ProcessList() {
  const { stages, where, title, tr } = useCold();
  return (
    <section aria-labelledby="process-title-list" className="band bg-ice">
      <div className="wrap">
        <h2 id="process-title-list" className="headline display-md text-deep">
          {title}
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((s, i) => (
            <li key={s.title} className="overflow-hidden rounded-[20px] bg-white shadow-[0_12px_28px_-16px_rgba(10,61,92,0.35)]">
              <img src={IMAGES[i]} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-5">
                <p className="text-sm font-semibold text-harbour">
                  {tr(`Step ${i + 1}, ${where(i).toLowerCase()} at ${fmt(COLD[i].t)}`, `第 ${i + 1} 步：${where(i)} ${fmt(COLD[i].t)}`)}
                </p>
                <h3 className="headline mt-1 text-[30px] text-deep">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

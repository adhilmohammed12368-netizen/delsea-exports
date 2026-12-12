import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import inspection from "@/assets/web/process-inspection.webp";

export function AboutTeaser() {
  return (
    <section aria-labelledby="about-title" className="band bg-white">
      <div className="wrap grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-14">
        <div data-animate="clip" className="group overflow-hidden rounded-[20px]">
          <img
            src={inspection}
            alt="Delsea staff in hygiene gear grading fresh fish on a steel table"
            loading="lazy"
            decoding="async"
            width={1536}
            height={1024}
            className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.04]"
          />
        </div>
        <div>
          <h2 id="about-title" data-animate className="headline display-md text-deep">
            A Kochi company since 2012
          </h2>
          <p data-animate style={{ "--i": 1 } as CSSProperties} className="mt-5 max-w-[46ch] text-[17px] text-deep">
            Delsea Exports started on Kerala's coast with one aim: get premium seafood from India's waters to buyers abroad, exactly to spec. Today we process, freeze and ship to 29 countries from our certified facility in Kochi.
          </p>
          <Link to="/about" data-animate style={{ "--i": 2 } as CSSProperties} className="mt-6 inline-flex h-12 items-center btn btn-light px-6">
            Our story
          </Link>
        </div>
      </div>
    </section>
  );
}

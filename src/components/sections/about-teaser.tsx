import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import inspection from "@/assets/web/process-inspection.webp";
import { useLp, useT } from "@/i18n/lang";

export function AboutTeaser() {
  const t = useT();
  const lp = useLp();
  return (
    <section aria-labelledby="about-title" className="band bg-white">
      <div className="wrap grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-14">
        <div data-animate="clip" className="group overflow-hidden rounded-[20px]">
          <img
            src={inspection}
            alt={t("Delsea staff in hygiene gear grading fresh fish on a steel table", "穿着卫生防护服的 Delsea 员工在不锈钢台上为鲜鱼分级")}
            loading="lazy"
            decoding="async"
            width={1536}
            height={1024}
            className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.04]"
          />
        </div>
        <div>
          <h2 id="about-title" data-animate className="headline display-md text-deep">
            {t("A Kochi company since 2012", "始于 2012 年的高知企业")}
          </h2>
          <p data-animate style={{ "--i": 1 } as CSSProperties} className="mt-5 max-w-[46ch] text-[17px] text-deep">
            {t(
              "Delsea Exports started on Kerala's coast with one aim: get premium seafood from India's waters to buyers abroad, exactly to spec. Today we process, freeze and ship to 29 countries from our certified facility in Kochi.",
              "Delsea Exports 起步于喀拉拉海岸，目标只有一个：把印度海域的优质海产品完全按规格送到海外买家手中。如今，我们在高知的认证工厂加工、冷冻，并发往 29 个国家。",
            )}
          </p>
          <Link to={lp("/about")} data-animate style={{ "--i": 2 } as CSSProperties} className="mt-6 inline-flex h-12 items-center btn btn-light px-6">
            {t("Our story", "我们的故事")}
          </Link>
        </div>
      </div>
    </section>
  );
}

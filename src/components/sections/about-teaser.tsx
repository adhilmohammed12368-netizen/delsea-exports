import { Link } from "react-router-dom";
import { PageTitle } from "@/components/layout/header";
import factory from "@/assets/web/delsea-factory.jpeg";
import logo from "@/assets/web/delsea-logo.webp";
import { site } from "@/data/site";
import { useLp, useT } from "@/i18n/lang";

export function AboutIntroduction({ full = false }: { full?: boolean }) {
  const t = useT();
  const lp = useLp();
  const heading = (
    <>
      <span className="block">{t("Your seafood", "您在印度的")}</span>
      <span className="block">{t("partner in India", "海产品合作伙伴")}</span>
    </>
  );
  const titleClass = "company-heading headline display-md text-deep";
  return (
    <section aria-labelledby={full ? undefined : "about-title"}
      className={full ? "bg-white pt-[108px] pb-16 md:pt-[136px]" : "band bg-white"}>
      <div className="wrap relative isolate grid items-center gap-5 md:grid-cols-[1.1fr_1fr] md:gap-12">
        <div className="contents md:relative md:isolate md:block">
          <img src={logo} alt="" aria-hidden="true"
            className="pointer-events-none absolute top-[70%] right-[4%] md:top-1/2 -z-10 w-[53%] -translate-y-1/2 opacity-[.045]" />
          {full
            ? <PageTitle compact={t("About", "关于我们")} className={titleClass + " hero-rise"}>{heading}</PageTitle>
            : <h2 id="about-title" data-animate className={titleClass}>{heading}</h2>}
          <div className="md:mt-6 grid max-w-[56ch] gap-4 text-[16px] leading-[1.58] text-deep lg:text-[17px]">
            {full ? <>
              <p>{t(
                `Founded in ${site.established} in Kochi, Kerala, Delsea Exports Private Limited processes and exports frozen seafood from India to buyers in 25+ countries.`,
                `Delsea Exports Private Limited 于 ${site.established} 年在印度喀拉拉邦高知成立，加工印度冷冻海产品并出口至 25 多个国家。`
              )}</p>
              <p>{t(
                "Since Ismail Manoj became Managing Director in 2021, DELSEA has strengthened its processing operations, quality management systems and relationships with international buyers.",
                "自 Ismail Manoj 于 2021 年出任董事总经理以来，DELSEA 不断加强加工运营和质量管理体系，并深化与国际买家的合作。"
              )}</p>
              <p>{t(
                "From sourcing to shipment, we focus on food safety, accurate grading and consistent quality. We prepare and pack each order to the buyer’s specifications.",
                "从原料采购到发运，我们注重食品安全、准确分级和稳定的品质，按买家要求加工和包装每一批订单。"
              )}</p>
              <p>{t(
                "We work closely with importers and distributors to build long-term partnerships through clear communication and reliable supply.",
                "我们与进口商和分销商紧密合作，通过透明沟通和稳定供货建立长期伙伴关系。"
              )}</p>
            </> : <p>{t(
              `Since ${site.established}, DELSEA has processed and exported frozen seafood from Kochi, Kerala. We supply importers and distributors in 25+ countries, grading and packing each order to the buyer’s specifications.`,
              `自 ${site.established} 年起，DELSEA 在印度喀拉拉邦高知加工并出口冷冻海产品。我们为 25 多个国家的进口商和分销商供货，按买家要求进行分级和包装。`
            )}</p>}
          </div>
          <p className="headline md:mt-6 text-[clamp(24px,2.3vw,32px)] leading-tight text-harbour">
            {t("Your trust. Our commitment.", "您的信任，我们的承诺。")}
          </p>
          {!full && <Link to={lp("/about")} className="md:mt-6 justify-self-start inline-flex h-12 items-center btn btn-light px-6">
            {t("Our story", "我们的故事")}
          </Link>}
        </div>
        <div data-animate="clip" className="group max-md:row-start-2 overflow-hidden rounded-[20px]">
          <img src={factory}
            alt={t("Delsea Exports processing facility in Kochi, Kerala", "DELSEA 位于印度喀拉拉邦高知的加工厂")}
            loading={full ? "eager" : "lazy"} decoding="async" width={1137} height={1280}
            className={`aspect-[4/3] w-full object-cover object-[40%_52%] ${full ? "md:aspect-[4/5]" : "transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.04]"}`}
          />
        </div>
      </div>
    </section>
  );
}

export function AboutTeaser() {
  return <AboutIntroduction />;
}

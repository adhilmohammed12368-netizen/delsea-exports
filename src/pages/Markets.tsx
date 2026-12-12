import { ExportMap } from "@/components/markets/export-map";
import { PageTitle } from "@/components/layout/header";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { totalCountries } from "@/components/markets/data";
import { CountUp } from "@/components/motion/count-up";
import { useLp, useT } from "@/i18n/lang";

export default function Markets() {
  const t = useT();
  const lp = useLp();
  return (
    <>
      <Seo
        title={t("Export markets | Delsea Exports", "出口市场 | Delsea Exports")}
        description={t(
          `Delsea Exports ships frozen seafood from Kochi to buyers in ${totalCountries} countries across Asia, Europe, Africa, the Caribbean and Oceania.`,
          `Delsea Exports 从高知向亚洲、欧洲、非洲、加勒比和大洋洲 ${totalCountries} 个国家的买家发运冷冻海产品。`,
        )}
        ogUrl={lp("/markets")}
      />
      <section className="bg-white pt-[120px] pb-16 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact={t("Markets", "出口市场")} className="hero-rise headline display-xl text-deep">
            <CountUp to={totalCountries} /> {t("countries", "个国家")}
          </PageTitle>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[48ch] text-[17px]">
            {t(
              "Every container leaves Cochin Port in reefer transport. These are the countries and ports our buyers receive at.",
              "每个集装箱都以冷藏运输从科钦港发出。以下是我们买家收货的国家和港口。",
            )}
          </p>
          <div className="mt-10">
            <ExportMap />
          </div>
        </div>
      </section>
      <QuoteBlock />
    </>
  );
}

import { ExportMap } from "@/components/markets/export-map";
import { PageTitle } from "@/components/layout/header";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { totalCountries } from "@/components/markets/data";
import { CountUp } from "@/components/motion/count-up";

export default function Markets() {
  return (
    <>
      <Seo
        title="Export markets | Delsea Exports"
        description={`Delsea Exports ships frozen seafood from Kochi to buyers in ${totalCountries} countries across Asia, Europe, Africa, the Caribbean and Oceania.`}
        ogUrl="/markets"
      />
      <section className="bg-white pt-[120px] pb-16 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact="Markets" className="hero-rise headline display-xl text-deep">
            <CountUp to={totalCountries} /> countries
          </PageTitle>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[48ch] text-[17px]">
            Every container leaves Cochin Port in reefer transport. These are the countries and ports our buyers receive at.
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

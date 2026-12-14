import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { BoatHero } from "@/components/boat/boat-hero";
import { IntroReveal } from "@/components/boat/intro-reveal";
import { CertStrip } from "@/components/sections/cert-strip";
import { CatchRail } from "@/components/catch/catch-rail";
import { CatchPreviewProvider } from "@/components/catch/catch-preview";
import { useLp, useProducts, useT } from "@/i18n/lang";
import { MarketsBlock } from "@/components/sections/markets-block";
import { ProcessSteps } from "@/components/sections/process-steps";
import { AboutTeaser } from "@/components/sections/about-teaser";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { site } from "@/data/site";

export default function Home() {
  const t = useT();
  const lp = useLp();
  const products = useProducts();
  return (
    <>
      <Seo
        title={t(`${site.name} — Your Seafood Partner in India`, `${site.name} | 您在印度的海产品合作伙伴`)}
        description={t(site.description, site.descriptionZh)}
        ogUrl={lp("/")}
      />
      <IntroReveal />
      <BoatHero />
      <CertStrip />
      <section aria-labelledby="catch-title" className="band bg-white pt-0">
        <div className="wrap">
          <h2 id="catch-title" data-animate className="headline display-lg text-deep">{t("The catch", "我们的渔获")}</h2>
          <p data-animate style={{ "--i": 1 } as React.CSSProperties} className="mt-4 max-w-[46ch] text-[17px]">
            {t("Every species we export. Tap one to see its cuts and ask for a price.", "我们出口的全部品种。点击查看规格，并直接询价。")}
          </p>
          <Link to={lp("/featured")} className="catch-featured btn btn-primary mt-5 inline-flex min-h-12 items-center gap-2 px-5 py-3 text-[15px]">
            <Star size={16} aria-hidden="true" fill="currentColor"/>
            {t("Explore Featured Products", "探索精选产品")}
            <ArrowRight size={17} aria-hidden="true"/>
          </Link>
        </div>
        <div className="mt-8">
          <CatchPreviewProvider>
            <CatchRail title={t("Finfish", "鱼类")} items={products.filter((p) => p.category === "fish")} href={lp("/products")} />
            <CatchRail title={t("Crustaceans", "甲壳类")} items={products.filter((p) => p.category === "shrimp")} href={lp("/products?cat=shrimp")} />
            <CatchRail title={t("Cephalopods", "头足类")} items={products.filter((p) => p.category === "cephalopod")} href={lp("/products?cat=cephalopod")} />
          </CatchPreviewProvider>
        </div>
      </section>
      <MarketsBlock />
      <ProcessSteps />
      <AboutTeaser />
      <QuoteBlock />
    </>
  );
}

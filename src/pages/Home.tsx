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
        title={t(`${site.name}, ${site.tagline}`, `${site.name} | ${site.taglineZh}`)}
        description={t(site.description, "印度高知的冷冻海产品出口商，向 29 个国家供应鱼类、虾类和头足类产品，通过 BRCGS、HACCP、ISO 22000 等国际食品安全认证。")}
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
        </div>
        <div className="mt-8">
          <CatchPreviewProvider>
            <CatchRail title={t("Fish", "鱼类")} items={products.filter((p) => p.category === "fish")} href={lp("/products")} />
            <CatchRail title={t("Shrimp", "虾类")} items={products.filter((p) => p.category === "shrimp")} href={lp("/products?cat=shrimp")} />
            <CatchRail title={t("Squid & octopus", "鱿鱼与章鱼")} items={products.filter((p) => p.category === "cephalopod")} href={lp("/products?cat=cephalopod")} />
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

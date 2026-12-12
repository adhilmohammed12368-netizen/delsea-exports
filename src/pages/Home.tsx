import { BoatHero } from "@/components/boat/boat-hero";
import { IntroReveal } from "@/components/boat/intro-reveal";
import { CertStrip } from "@/components/sections/cert-strip";
import { CatchRail } from "@/components/catch/catch-rail";
import { CatchPreviewProvider } from "@/components/catch/catch-preview";
import { products } from "@/data/products";
import { MarketsBlock } from "@/components/sections/markets-block";
import { ProcessSteps } from "@/components/sections/process-steps";
import { AboutTeaser } from "@/components/sections/about-teaser";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <Seo title={`${site.name}, ${site.tagline}`} description={site.description} ogUrl="/" />
      <IntroReveal />
      <BoatHero />
      <CertStrip />
      <section aria-labelledby="catch-title" className="band bg-white pt-0">
        <div className="wrap">
          <h2 id="catch-title" data-animate className="headline display-lg text-deep">The catch</h2>
          <p data-animate style={{ "--i": 1 } as React.CSSProperties} className="mt-4 max-w-[46ch] text-[17px]">
            Every species we export. Tap one to see its cuts and ask for a price.
          </p>
        </div>
        <div className="mt-8">
          <CatchPreviewProvider>
            <CatchRail title="Fish" items={products.filter((p) => p.category === "fish")} href="/products" />
            <CatchRail title="Shrimp" items={products.filter((p) => p.category === "shrimp")} href="/products?cat=shrimp" />
            <CatchRail title="Squid & octopus" items={products.filter((p) => p.category === "cephalopod")} href="/products?cat=cephalopod" />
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

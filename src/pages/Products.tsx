import { CatchGrid } from "@/components/catch/catch-grid";
import { CatchPreviewProvider } from "@/components/catch/catch-preview";
import { PageTitle } from "@/components/layout/header";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { products } from "@/data/products";
import { CountUp } from "@/components/motion/count-up";

export default function Products() {
  return (
    <>
      <Seo
        title="Products | Delsea Exports"
        description="Frozen fish, shrimp, squid, cuttlefish and octopus from the Arabian Sea, in the cuts and packing your market needs."
        ogUrl="/products"
      />
      <section className="bg-white pt-[120px] pb-16 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact="Products" className="hero-rise headline display-xl text-deep">
            <CountUp to={products.length} /> species
          </PageTitle>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[48ch] text-[17px]">
            Frozen whole or cut to spec, glazed and packed for your market. Don't see a size or cut? Ask, and we'll quote it.
          </p>
          <div className="mt-10">
            <CatchPreviewProvider>
              <CatchGrid />
            </CatchPreviewProvider>
          </div>
        </div>
      </section>
      <QuoteBlock />
    </>
  );
}

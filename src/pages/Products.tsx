import { CatchGrid } from "@/components/catch/catch-grid";
import { CatchPreviewProvider } from "@/components/catch/catch-preview";
import { PageTitle } from "@/components/layout/header";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { products } from "@/data/products";
import { useLp, useT } from "@/i18n/lang";
import { CountUp } from "@/components/motion/count-up";

export default function Products() {
  const t = useT();
  const lp = useLp();
  return (
    <>
      <Seo
        title={t("Products | Delsea Exports", "产品 | Delsea Exports")}
        description={t(
          "Frozen fish, shrimp, squid, cuttlefish and octopus from the Arabian Sea, in the cuts and packing your market needs.",
          "来自阿拉伯海的冷冻鱼、虾、鱿鱼、墨鱼和章鱼，可按您市场需要的规格分切和包装。",
        )}
        ogUrl={lp("/products")}
      />
      <section className="bg-white pt-[120px] pb-16 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact={t("Products", "产品")} className="hero-rise headline display-xl text-deep">
            <CountUp to={products.length} /> {t("species", "个品种")}
          </PageTitle>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[48ch] text-[17px]">
            {t(
              "Frozen whole or cut to spec, glazed and packed for your market. Don't see a size or cut? Ask, and we'll quote it.",
              "整条冷冻或按规格分切，镀冰衣并按您的市场要求包装。没有找到需要的规格或切法？直接询问，我们为您报价。",
            )}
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

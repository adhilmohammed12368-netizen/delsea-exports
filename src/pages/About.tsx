import { AboutIntroduction } from "@/components/sections/about-teaser";
import { ProcessSteps } from "@/components/sections/process-steps";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { useLp, useT } from "@/i18n/lang";

export default function About() {
  const t = useT();
  const lp = useLp();
  return (
    <>
      <Seo
        title={t("About | Delsea Exports", "关于我们 | Delsea Exports")}
        description={t(
          "Delsea Exports Private Limited processes and exports frozen seafood from Kochi, India, to buyers in 25+ countries.",
          "Delsea Exports 于 2012 年在印度喀拉拉邦高知成立，现向 25 多个国家出口冷冻海产品。",
        )}
        ogUrl={lp("/about")}
      />
      <AboutIntroduction full />
      <ProcessSteps />
      <QuoteBlock />
    </>
  );
}

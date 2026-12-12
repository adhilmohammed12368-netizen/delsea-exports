import { ContactBlock } from "@/components/sections/contact-block";
import { PageTitle } from "@/components/layout/header";
import { Seo } from "@/components/Seo";
import { useLp, useT } from "@/i18n/lang";

export default function Contact() {
  const t = useT();
  const lp = useLp();
  return (
    <>
      <Seo
        title={t("Request a quote | Delsea Exports", "询价 | Delsea Exports")}
        description={t(
          "Tell Delsea Exports the species, cut, volume and destination port. Our export team replies within one business day.",
          "告诉 Delsea Exports 您需要的品种、规格、数量和目的港，我们的出口团队将在一个工作日内回复。",
        )}
        ogUrl={lp("/contact")}
      />
      <section className="bg-white pt-[120px] pb-20 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact={t("Quote", "询价")} className="hero-rise headline display-xl max-w-[10ch] text-deep">
            {t("Request a quote", "询价")}
          </PageTitle>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[48ch] text-[17px]">
            {t(
              "Tell us the species, cut, volume and destination port. Our export team replies within one business day.",
              "告诉我们您需要的品种、规格、数量和目的港，我们的出口团队将在一个工作日内回复。",
            )}
          </p>
          <div className="mt-12">
            <ContactBlock />
          </div>
        </div>
      </section>
    </>
  );
}

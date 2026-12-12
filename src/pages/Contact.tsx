import { ContactBlock } from "@/components/sections/contact-block";
import { PageTitle } from "@/components/layout/header";
import { Seo } from "@/components/Seo";

export default function Contact() {
  return (
    <>
      <Seo
        title="Request a quote | Delsea Exports"
        description="Tell Delsea Exports the species, cut, volume and destination port. Our export team replies within one business day."
        ogUrl="/contact"
      />
      <section className="bg-white pt-[120px] pb-20 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact="Quote" className="hero-rise headline display-xl max-w-[10ch] text-deep">
            Request a quote
          </PageTitle>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[48ch] text-[17px]">
            Tell us the species, cut, volume and destination port. Our export team replies within one business day.
          </p>
          <div className="mt-12">
            <ContactBlock />
          </div>
        </div>
      </section>
    </>
  );
}

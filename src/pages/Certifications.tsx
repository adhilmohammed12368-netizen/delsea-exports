import { PageTitle } from "@/components/layout/header";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { certifications } from "@/data/site";
import brcgs from "@/assets/web/certs/brcgs.webp";
import iso from "@/assets/web/certs/iso2200.webp";
import haccp from "@/assets/web/certs/haccp.webp";
import usfda from "@/assets/web/certs/usfda.webp";
import sfda from "@/assets/web/certs/sfda.webp";
import fssai from "@/assets/web/certs/fssai.webp";

const LOGOS: Record<string, string> = { BRCGS: brcgs, "ISO 22000": iso, HACCP: haccp, USFDA: usfda, SFDA: sfda, FSSAI: fssai };

export default function Certifications() {
  return (
    <>
      <Seo
        title="Certifications | Delsea Exports"
        description="BRCGS, ISO 22000, HACCP, USFDA, SFDA and FSSAI: the food safety standards Delsea Exports is audited against."
        ogUrl="/certifications"
      />
      <section className="bg-white pt-[120px] pb-16 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact="Certified" className="hero-rise headline display-xl max-w-[10ch] text-deep">
            Audited and certified
          </PageTitle>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[50ch] text-[17px]">
            Our Kochi facility is audited against these food safety standards, so your shipment clears inspection at the port it lands in.
          </p>
          <ul className="mt-12 grid border-t border-rule md:grid-cols-2">
            {certifications.map((c, i) => (
              <li key={c.code} data-animate style={{ "--i": i % 2 } as React.CSSProperties} className="group grid grid-cols-[88px_1fr] items-center gap-5 border-b border-rule py-6 md:pr-8">
                <img src={LOGOS[c.code]} alt={`${c.code} logo`} width={88} height={88} loading="lazy" className="h-[88px] w-[88px] object-contain transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-6 group-hover:scale-110" />
                <div>
                  <h2 className="headline text-[36px] text-deep">{c.code}</h2>
                  <p className="mt-1 text-[15px] font-medium">{c.name}</p>
                  <p className="text-[15px] text-muted">{c.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <QuoteBlock />
    </>
  );
}

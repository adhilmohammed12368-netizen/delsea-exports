import { PageTitle } from "@/components/layout/header";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { useCertifications, useLp, useT } from "@/i18n/lang";
import brcgs from "@/assets/web/certs/brcgs.webp";
import iso from "@/assets/web/certs/iso2200.webp";
import haccp from "@/assets/web/certs/haccp.webp";
import usfda from "@/assets/web/certs/usfda.webp";
import sfda from "@/assets/web/certs/sfda.webp";
import fssai from "@/assets/web/certs/fssai.webp";

const LOGOS: Record<string, string> = { BRCGS: brcgs, "ISO 22000": iso, HACCP: haccp, USFDA: usfda, SFDA: sfda, FSSAI: fssai };

export default function Certifications() {
  const t = useT();
  const lp = useLp();
  const certifications = useCertifications();
  return (
    <>
      <Seo
        title={t("Certifications | Delsea Exports", "资质认证 | Delsea Exports")}
        description={t(
          "BRCGS, ISO 22000, HACCP, USFDA, SFDA and FSSAI: the food safety standards Delsea Exports is audited against.",
          "BRCGS、ISO 22000、HACCP、USFDA、SFDA 和 FSSAI：Delsea Exports 通过审核的食品安全标准。",
        )}
        ogUrl={lp("/certifications")}
      />
      <section className="bg-white pt-[120px] pb-16 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact={t("Certified", "资质认证")} className="hero-rise headline display-xl max-w-[10ch] text-deep">
            {t("Audited and certified", "严格审核，权威认证")}
          </PageTitle>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[50ch] text-[17px]">
            {t(
              "Our Kochi facility is audited against these food safety standards, so your shipment clears inspection at the port it lands in.",
              "我们的高知工厂按以下食品安全标准接受审核，确保您的货物在目的港顺利通过检验。",
            )}
          </p>
          <ul className="mt-12 grid border-t border-rule md:grid-cols-2">
            {certifications.map((c, i) => (
              <li key={c.code} data-animate style={{ "--i": i % 2 } as React.CSSProperties} className="group grid grid-cols-[88px_1fr] items-center gap-5 border-b border-rule py-6 md:pr-8">
                <img src={LOGOS[c.code]} alt={t(`${c.code} logo`, `${c.code} 标志`)} width={88} height={88} loading="lazy" className="h-[88px] w-[88px] object-contain transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-6 group-hover:scale-110" />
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

import { PageTitle } from "@/components/layout/header";
import { ProcessSteps } from "@/components/sections/process-steps";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Seo } from "@/components/Seo";
import { site } from "@/data/site";
import { useDirectors, useLp, useT } from "@/i18n/lang";
import inspection from "@/assets/web/process-inspection.webp";
import ismail from "@/assets/web/manoj.webp";
import nahid from "@/assets/web/muhammednahid.webp";

const PORTRAITS: Record<string, string> = { "Ismail Manoj": ismail, "Mohammed Nahid": nahid };

export default function About() {
  const t = useT();
  const lp = useLp();
  const directors = useDirectors();
  return (
    <>
      <Seo
        title={t("About | Delsea Exports", "关于我们 | Delsea Exports")}
        description={t(
          "Delsea Exports was founded in Kochi, Kerala in 2012 and now ships premium frozen seafood to 29 countries.",
          "Delsea Exports 于 2012 年在印度喀拉拉邦高知成立，现向 29 个国家出口优质冷冻海产品。",
        )}
        ogUrl={lp("/about")}
      />
      <section className="bg-white pt-[120px] pb-16 md:pt-[160px]">
        <div className="wrap">
          <PageTitle compact={t("About", "关于我们")} className="hero-rise headline display-xl max-w-[10ch] text-deep">
            {t(`Kochi since ${site.established}`, `始于 ${site.established} 年的高知企业`)}
          </PageTitle>
          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
            <div className="grid content-start gap-5 text-[17px]">
              <p>
                {t(
                  `Delsea Exports was founded in ${site.established} in Kochi, Kerala, with a simple aim: get premium seafood from India's coastline to buyers around the world, exactly to spec.`,
                  `Delsea Exports 于 ${site.established} 年在印度喀拉拉邦高知成立，目标很简单：把印度沿海的优质海产品，完全按照规格要求送到世界各地的买家手中。`,
                )}
              </p>
              <p>
                {t(
                  "In 2021 Ismail Manoj became Managing Director. Since then the company has strengthened its operations, raised quality standards across every stage of processing, and grown to serve buyers in 29 countries.",
                  "2021 年，Ismail Manoj 出任董事总经理。此后公司不断加强运营，提升每个加工环节的质量标准，客户已遍及 29 个国家。",
                )}
              </p>
              <p>
                {t(
                  "Today we combine Kerala's marine resources with certified processing, strict food safety and dependable logistics, and we're building relationships with buyers that last.",
                  "如今，我们将喀拉拉的海洋资源与经认证的加工能力、严格的食品安全管理和可靠的物流相结合，与买家建立长期合作。",
                )}
              </p>
            </div>
            <img
              data-animate="clip"
              src={inspection}
              alt={t("Delsea staff in hygiene gear grading fresh fish on a steel table", "穿着卫生防护服的 Delsea 员工在不锈钢台上为鲜鱼分级")}
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full rounded-[20px] object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="people-title" className="band bg-white pt-0">
        <div className="wrap">
          <h2 id="people-title" data-animate className="headline display-md text-deep">{t("Who runs it", "管理团队")}</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2">
            {directors.map((d, i) => (
              <li key={d.name} data-animate style={{ "--i": i } as React.CSSProperties} className="group grid grid-cols-[112px_1fr] items-center gap-5 border-t border-rule pt-6">
                <img src={PORTRAITS[d.name]} alt={t(`Portrait of ${d.name}`, `${d.name} 的照片`)} width={112} height={112} loading="lazy" className="aspect-square w-full rounded-2xl bg-ice object-cover shadow-[0_10px_24px_-12px_rgba(10,61,92,0.45)] transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-2 group-hover:scale-105" />
                <div>
                  <h3 className="headline text-[32px] text-deep">{d.name}</h3>
                  <p className="text-[15px] font-semibold text-harbour">{d.role}</p>
                  <p className="mt-1 text-[15px] text-muted">{d.experience}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps />
      <QuoteBlock />
    </>
  );
}

import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useCertifications, useLp, useT } from "@/i18n/lang";
import { CERT_LOGOS } from "@/data/cert-logos";

/** Buyers check certifications first, so they come straight after the hero. */
export function CertStrip() {
  const t = useT();
  const lp = useLp();
  const certifications = useCertifications();
  return (
    <section aria-labelledby="certs-title" className="band bg-white">
      <div className="wrap">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
          <div>
            <h2 id="certs-title" data-animate className="headline display-md text-deep">
              {t("Audited and certified", "严格审核，权威认证")}
            </h2>
            <p data-animate style={{ "--i": 1 } as CSSProperties} className="mt-3 max-w-[44ch] text-[16px] text-muted">
              {t("Six food safety standards, checked by independent auditors at our Kochi facility.", "六项食品安全标准，由独立审核机构在我们的高知工厂现场审核。")}
            </p>
          </div>
          <Link
            to={lp("/certifications")}
            data-animate="fade"
            className="link-sweep self-start py-1 text-[15px] font-semibold text-cobalt md:self-auto"
          >
            {t("What each one covers", "了解各项认证")}
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-10 md:gap-4 lg:grid-cols-6">
          {certifications.map((c, i) => (
            <li key={c.code} data-animate style={{ "--i": i } as CSSProperties}>
              <Link
                to={lp("/certifications")}
                className="group flex h-full flex-col rounded-[20px] bg-white p-4 shadow-[inset_0_0_0_1px_rgba(10,61,92,0.08),0_2px_4px_rgba(10,61,92,0.05),0_12px_26px_-16px_rgba(10,61,92,0.35)] transition-[translate,box-shadow] duration-500 ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[inset_0_0_0_1px_rgba(10,61,92,0.1),0_4px_8px_rgba(10,61,92,0.07),0_20px_36px_-18px_rgba(10,61,92,0.45)] md:p-5"
              >
                {/* same-size logo stage for every mark (logos have transparent backgrounds) */}
                <span className="grid h-16 place-items-center rounded-2xl bg-white">
                  <img
                    src={CERT_LOGOS[c.code]}
                    alt=""
                    width={120}
                    height={64}
                    loading="lazy"
                    className="max-h-12 w-auto max-w-[80%] object-contain transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-110"
                  />
                </span>
                <span className="mt-4 border-t border-rule pt-3">
                  <span className="headline block text-[26px] text-deep transition-colors duration-300 group-hover:text-harbour">{c.code}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted">{c.note}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

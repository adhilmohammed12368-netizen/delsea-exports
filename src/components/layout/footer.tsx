import { Link } from "react-router-dom";
import { site, certifications } from "@/data/site";
import { useT } from "@/i18n/lang";
import { Logo } from "./logo";
import { useNav } from "./nav-item";
import { WeChatId } from "./wechat";

export function Footer() {
  const t = useT();
  const nav = useNav();
  return (
    <footer className="pb-bar border-t border-rule bg-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo size="lg" />
          <p className="headline mt-4 text-[26px] text-harbour">{t(site.tagline, site.taglineZh)}</p>
          <p className="mt-3 text-[15px] text-muted">
            {t(
              "Frozen seafood from the Arabian Sea, processed in Kochi and shipped to buyers in 25+ countries.",
              "来自阿拉伯海的冷冻海产品，在高知加工，发往 25 多个国家的买家。",
            )}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-harbour">{t("Pages", "页面")}</h2>
          <ul className="mt-3 grid gap-1">
            {nav.map((i) => (
              <li key={i.to} className="py-1">
                <Link to={i.to} className="link-sweep py-0.5 text-[15px] hover:text-cobalt">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-harbour">{t("Contact", "联系方式")}</h2>
          <ul className="mt-3 grid gap-1 text-[15px]">
            <li className="py-1.5">{t(site.address, site.addressZh)}</li>
            <li>
              <a href={`mailto:${site.email}`} className="link-sweep py-0.5 hover:text-cobalt">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsappUrl} target="_blank" rel="noreferrer" className="link-sweep py-0.5 hover:text-cobalt">
                WhatsApp {site.whatsapp}
              </a>
            </li>
            <li className="py-1">
              <WeChatId label={t("WeChat", "微信")} />
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-harbour">{t("Certified", "资质认证")}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[15px] md:grid-cols-1">
            {certifications.map((c) => (
              <li key={c.code} className="py-1.5">
                {c.code}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-1 border-t border-rule py-5 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}
        </p>
        <p>
          {site.city}, {site.country}
        </p>
      </div>
    </footer>
  );
}

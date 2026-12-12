import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { useLp, useT } from "@/i18n/lang";

export default function NotFound() {
  const t = useT();
  const lp = useLp();
  return (
    <>
      <Seo title={t("Page not found | Delsea Exports", "页面未找到 | Delsea Exports")} />
      <section className="bg-white pt-[140px] pb-24 md:pt-[180px]">
        <div className="wrap">
          <h1 className="hero-rise headline display-xl max-w-[9ch] text-deep">{t("Lost at sea", "迷失在大海中")}</h1>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[42ch] text-[17px]">{t("This page doesn't exist or has moved. Head back to the harbour, or browse what we export.", "此页面不存在或已移动。返回首页，或浏览我们的出口产品。")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={lp("/")} className="inline-flex h-12 items-center btn btn-primary px-7">{t("Go to home", "返回首页")}</Link>
            <Link to={lp("/products")} className="inline-flex h-12 items-center btn btn-light px-7">{t("See products", "查看产品")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

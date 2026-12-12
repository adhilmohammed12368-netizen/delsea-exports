import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { site } from "@/data/site";
import { useLp, useT } from "@/i18n/lang";
import { WeChatId } from "@/components/layout/wechat";

export function QuoteBlock() {
  const t = useT();
  const lp = useLp();
  return (
    <section aria-labelledby="quote-title" className="band bg-harbour text-white">
      <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <h2 id="quote-title" data-animate className="headline display-lg max-w-[12ch]">
            {t("Let's fill your next container", "一起装满您的下一个集装箱")}
          </h2>
          <p data-animate style={{ "--i": 1 } as CSSProperties} className="mt-5 max-w-[44ch] text-[17px]">
            {t(
              "Tell us the species, cut, volume and destination port. Our export team replies within one business day.",
              "告诉我们您需要的品种、规格、数量和目的港，我们的出口团队将在一个工作日内回复。",
            )}
          </p>
          <Link to={lp("/contact")} data-animate style={{ "--i": 2 } as CSSProperties} className="mt-7 inline-flex h-12 items-center btn btn-on-blue px-7">
            {t("Request a quote", "立即询价")}
          </Link>
        </div>
        <dl data-animate style={{ "--i": 3 } as CSSProperties} className="grid gap-4 text-[16px]">
          <div>
            <dt className="text-sm text-white">WhatsApp</dt>
            <dd>
              <a href={site.whatsappUrl} target="_blank" rel="noreferrer" className="link-sweep font-semibold">
                {site.whatsapp}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-white">{t("WeChat", "微信")}</dt>
            <dd>
              <WeChatId onBlue />
            </dd>
          </div>
          <div>
            <dt className="text-sm text-white">{t("Email", "邮箱")}</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="link-sweep font-semibold">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-white">{t("Office", "办公地址")}</dt>
            <dd className="font-semibold">{t(site.address, site.addressZh)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { z } from "zod";
import { Check } from "lucide-react";
import emailjs from "@emailjs/browser";
import { site } from "@/data/site";
import { products } from "@/data/products";
import { useLang, useProducts, useT } from "@/i18n/lang";
import { WeChatId } from "@/components/layout/wechat";

type Tr = (en: string, zh: string) => string;
const makeSchema = (t: Tr) =>
  z.object({
    name: z.string().trim().min(1, t("Enter your name", "请填写您的姓名")).max(100),
    company: z.string().trim().max(120).optional().or(z.literal("")),
    country: z.string().trim().min(1, t("Enter the destination country", "请填写目的国家")).max(80),
    email: z.string().trim().email(t("Enter an email like name@company.com", "请填写有效邮箱，例如 name@company.com")).max(255),
    phone: z.string().trim().max(40).optional().or(z.literal("")),
    product: z.string().trim().max(80).optional().or(z.literal("")),
    message: z.string().trim().min(10, t("Add a line about volume, cut or port so we can quote", "请简单说明数量、规格或目的港，方便我们报价")).max(1500),
  });

type Errors = Partial<Record<keyof z.infer<ReturnType<typeof makeSchema>>, string>>;

const input =
  "mt-1.5 h-12 w-full rounded-[14px] border border-deep/25 bg-white px-4 text-deep outline-none transition-[border-color,box-shadow] duration-200 hover:border-deep/45 focus:border-cobalt focus:shadow-[0_0_0_4px_rgba(2,119,182,0.15),0_8px_20px_-12px_rgba(2,119,182,0.5)] aria-[invalid=true]:border-[#B42318]";

export function ContactBlock() {
  const [params] = useSearchParams();
  const t = useT();
  const lang = useLang();
  const shown = useProducts();
  const schema = useMemo(() => makeSchema(t), [t]);
  const asked = params.get("product") ?? "";
  const preset = products.some((p) => p.name === asked) ? asked : "";
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      await emailjs.send(
        "service_24fys1f",
        "template_ekbmrqh",
        {
          name: data.name,
          company: data.company,
          country: data.country,
          email: data.email,
          phone: data.phone,
          product: data.product,
          // Chinese-site enquiries are marked so the team knows to reply in Chinese or via WeChat
          message: lang === "zh" ? `[Chinese site] ${data.message}` : data.message,
        },
        "Q0X5sQwDq4GS3M0k0",
      );
      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("failed");
    }
  };

  return (
    <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
      <form onSubmit={onSubmit} noValidate className="min-w-0">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" label={t("Name", "姓名")} autoComplete="name" error={errors.name} />
          <Field name="company" label={t("Company", "公司")} optional optionalText={t("(optional)", "（选填）")} autoComplete="organization" error={errors.company} />
          <Field name="country" label={t("Destination country", "目的国家")} autoComplete="country-name" error={errors.country} />
          <Field name="email" label={t("Email", "邮箱")} type="email" autoComplete="email" error={errors.email} />
          <Field name="phone" label={t("Phone", "电话 / 微信")} type="tel" optional optionalText={t("(optional)", "（选填）")} autoComplete="tel" error={errors.phone} />
          <div className="group min-w-0">
            <label htmlFor="product" className="text-[15px] font-medium transition-colors group-focus-within:text-cobalt">
              {t("Product", "产品")} <span className="font-normal text-muted">{t("(optional)", "（选填）")}</span>
            </label>
            <select id="product" name="product" defaultValue={preset} className={input}>
              <option value="">{t("Choose a species", "选择品种")}</option>
              {products.map((p, i) => (
                <option key={p.slug} value={p.name}>
                  {lang === "zh" ? `${shown[i].name}（${p.name}）` : p.name}
                </option>
              ))}
              <option value="Other">{t("Other or mixed", "其他或混装")}</option>
            </select>
          </div>
        </div>

        <div className="group mt-5">
          <label htmlFor="message" className="text-[15px] font-medium transition-colors group-focus-within:text-cobalt">
            {t("What do you need?", "您的需求")}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            aria-invalid={!!errors.message || undefined}
            aria-describedby={errors.message ? "message-error" : "message-hint"}
            className={`${input} h-auto py-3`}
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-sm text-[#B42318]">{errors.message}</p>
          ) : (
            <p id="message-hint" className="mt-1.5 text-sm text-muted">{t("Volume, cut, packing and destination port.", "数量、规格、包装和目的港。")}</p>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex h-12 min-w-[11rem] items-center justify-center gap-2 btn btn-primary px-7 disabled:opacity-70"
          >
            {status === "sending" ? (
              <>
                <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                {t("Sending enquiry…", "正在发送…")}
              </>
            ) : (
              t("Send enquiry", "发送询价")
            )}
          </button>
          <p role="status" className="text-[15px]">
            {status === "sent" && (
              <span className="inline-flex items-center gap-2 font-medium text-harbour">
                <span className="pop grid h-6 w-6 place-items-center rounded-full bg-harbour text-white"><Check aria-hidden="true" className="h-3.5 w-3.5" /></span> {t("Enquiry sent. We reply within one business day.", "询价已发送，我们将在一个工作日内回复。")}
              </span>
            )}
            {status === "failed" && (
              <span className="text-[#B42318]">
                {t("The enquiry didn't send. Try again, or email", "询价未能发送。请重试，或发邮件至")}{" "}
                <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
              </span>
            )}
          </p>
        </div>
      </form>

      <aside className="grid content-start gap-6">
        <dl className="grid gap-5 border-t border-rule pt-6">
          <div>
            <dt className="text-sm text-muted">WhatsApp</dt>
            <dd><a href={site.whatsappUrl} target="_blank" rel="noreferrer" className="text-[17px] font-semibold text-cobalt hover:underline">{site.whatsapp}</a></dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t("WeChat", "微信")}</dt>
            <dd className="text-[17px] text-deep">
              <WeChatId />
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t("Email", "邮箱")}</dt>
            <dd><a href={`mailto:${site.email}`} className="text-[17px] font-semibold text-cobalt hover:underline">{site.email}</a></dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t("Office", "办公地址")}</dt>
            <dd className="text-[17px] font-semibold">{t(site.address, site.addressZh)}</dd>
          </div>
        </dl>
        {/* Google Maps doesn't load in mainland China, so the Chinese page leaves it out */}
        {lang === "en" && <iframe
          title="Map of Kochi, Kerala"
          src="https://www.google.com/maps?q=Kochi%2C%20Kerala%2C%20India&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-[4/3] w-full rounded-[20px] border-0"
        />}
      </aside>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  optional,
  autoComplete,
  error,
  optionalText = "(optional)",
}: {
  name: string;
  label: string;
  type?: string;
  optional?: boolean;
  autoComplete?: string;
  error?: string;
  optionalText?: string;
}) {
  return (
    <div className="group min-w-0">
      <label htmlFor={name} className="text-[15px] font-medium transition-colors group-focus-within:text-cobalt">
        {label} {optional && <span className="font-normal text-muted">{optionalText}</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={255}
        aria-invalid={!!error || undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={input}
      />
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm text-[#B42318]">{error}</p>}
    </div>
  );
}

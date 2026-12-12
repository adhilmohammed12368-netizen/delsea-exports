import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { z } from "zod";
import { Check } from "lucide-react";
import emailjs from "@emailjs/browser";
import { site } from "@/data/site";
import { products } from "@/data/products";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  country: z.string().trim().min(1, "Enter the destination country").max(80),
  email: z.string().trim().email("Enter an email like name@company.com").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  product: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Add a line about volume, cut or port so we can quote").max(1500),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const input =
  "mt-1.5 h-12 w-full rounded-[14px] border border-deep/25 bg-white px-4 text-deep outline-none transition-[border-color,box-shadow] duration-200 hover:border-deep/45 focus:border-cobalt focus:shadow-[0_0_0_4px_rgba(2,119,182,0.15),0_8px_20px_-12px_rgba(2,119,182,0.5)] aria-[invalid=true]:border-[#B42318]";

export function ContactBlock() {
  const [params] = useSearchParams();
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
          message: data.message,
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
          <Field name="name" label="Name" autoComplete="name" error={errors.name} />
          <Field name="company" label="Company" optional autoComplete="organization" error={errors.company} />
          <Field name="country" label="Destination country" autoComplete="country-name" error={errors.country} />
          <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
          <Field name="phone" label="Phone" type="tel" optional autoComplete="tel" error={errors.phone} />
          <div className="group min-w-0">
            <label htmlFor="product" className="text-[15px] font-medium transition-colors group-focus-within:text-cobalt">
              Product <span className="font-normal text-muted">(optional)</span>
            </label>
            <select id="product" name="product" defaultValue={preset} className={input}>
              <option value="">Choose a species</option>
              {products.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Other">Other or mixed</option>
            </select>
          </div>
        </div>

        <div className="group mt-5">
          <label htmlFor="message" className="text-[15px] font-medium transition-colors group-focus-within:text-cobalt">
            What do you need?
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
            <p id="message-hint" className="mt-1.5 text-sm text-muted">Volume, cut, packing and destination port.</p>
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
                Sending enquiry…
              </>
            ) : (
              "Send enquiry"
            )}
          </button>
          <p role="status" className="text-[15px]">
            {status === "sent" && (
              <span className="inline-flex items-center gap-2 font-medium text-harbour">
                <span className="pop grid h-6 w-6 place-items-center rounded-full bg-harbour text-white"><Check aria-hidden="true" className="h-3.5 w-3.5" /></span> Enquiry sent. We reply within one business day.
              </span>
            )}
            {status === "failed" && (
              <span className="text-[#B42318]">
                The enquiry didn't send. Try again, or email{" "}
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
            <dt className="text-sm text-muted">Email</dt>
            <dd><a href={`mailto:${site.email}`} className="text-[17px] font-semibold text-cobalt hover:underline">{site.email}</a></dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Office</dt>
            <dd className="text-[17px] font-semibold">{site.address}</dd>
          </div>
        </dl>
        <iframe
          title="Map of Kochi, Kerala"
          src="https://www.google.com/maps?q=Kochi%2C%20Kerala%2C%20India&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-[4/3] w-full rounded-[20px] border-0"
        />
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
}: {
  name: string;
  label: string;
  type?: string;
  optional?: boolean;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <div className="group min-w-0">
      <label htmlFor={name} className="text-[15px] font-medium transition-colors group-focus-within:text-cobalt">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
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

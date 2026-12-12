import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { site } from "@/data/site";

export function QuoteBlock() {
  return (
    <section aria-labelledby="quote-title" className="band bg-harbour text-white">
      <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <h2 id="quote-title" data-animate className="headline display-lg max-w-[12ch]">
            Let's fill your next container
          </h2>
          <p data-animate style={{ "--i": 1 } as CSSProperties} className="mt-5 max-w-[44ch] text-[17px]">
            Tell us the species, cut, volume and destination port. Our export team replies within one business day.
          </p>
          <Link to="/contact" data-animate style={{ "--i": 2 } as CSSProperties} className="mt-7 inline-flex h-12 items-center btn btn-on-blue px-7">
            Request a quote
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
            <dt className="text-sm text-white">Email</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="link-sweep font-semibold">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-white">Office</dt>
            <dd className="font-semibold">{site.address}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

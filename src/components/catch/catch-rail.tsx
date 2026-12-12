import { useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/data/products";
import { CatchCard } from "./catch-card";
import { useT } from "@/i18n/lang";

/** A Netflix-style row: title, "See all", arrows on desktop, swipeable cards. */
export function CatchRail({ title, items, href }: { title: string; items: Product[]; href: string }) {
  const track = useRef<HTMLUListElement>(null);
  const t = useT();
  const [edge, setEdge] = useState({ start: true, end: false });
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollWidth - el.clientWidth - el.scrollLeft < 8 });
  };
  const page = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <section aria-label={title} className="mt-10 first:mt-0">
      <div className="wrap flex items-end justify-between gap-4">
        <h3 data-animate className="headline text-[32px] text-deep md:text-[40px]">
          {title} <span className="font-sans text-[15px] font-semibold normal-case tracking-normal text-muted">{items.length}</span>
        </h3>
        <div className="flex items-center gap-2">
          <Link to={href} className="link-sweep mr-1 py-1 text-[15px] font-semibold text-cobalt">
            {t("See all", "查看全部")}
          </Link>
          <button type="button" onClick={() => page(-1)} disabled={edge.start} aria-label={t(`Scroll ${title} left`, `${title}：向左滚动`)} className="btn-icon hidden h-10 w-10 transition-opacity disabled:opacity-35 md:grid">
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={edge.end} aria-label={t(`Scroll ${title} right`, `${title}：向右滚动`)} className="btn-icon hidden h-10 w-10 transition-opacity disabled:opacity-35 md:grid">
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pt-3 pb-8 [scroll-padding-inline:20px] md:gap-4 md:px-[max(48px,calc((100vw_-_1240px)/2_+_48px))] md:[scroll-padding-inline:max(48px,calc((100vw_-_1240px)/2_+_48px))]"
      >
        {items.map((p, i) => (
          <li key={p.slug} data-animate style={{ "--i": Math.min(i, 6) } as CSSProperties} className="w-[44%] max-w-[230px] shrink-0 snap-start sm:w-[30%] md:w-[220px]">
            <CatchCard product={p} className="h-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}

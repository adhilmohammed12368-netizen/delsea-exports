import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import type { ProductCategory } from "@/data/products";
import { useProducts, useT } from "@/i18n/lang";
import { useUrlFilter } from "@/hooks/nav";
import { CatchCard } from "./catch-card";

export const CATS = [
  { id: "fish", label: "Finfish", zh: "鱼类" },
  { id: "shrimp", label: "Crustaceans", zh: "甲壳类" },
  { id: "cephalopod", label: "Cephalopods", zh: "头足类" },
] as const;
const IDS = CATS.map((c) => c.id) as readonly ProductCategory[];

/** Products page: tabs (kept in the URL) over a grid of catch cards. */
export function CatchGrid() {
  const [cat, setCat] = useUrlFilter<ProductCategory>("cat", "fish", IDS);
  const products = useProducts();
  const t = useT();
  const list = products.filter((p) => p.category === cat);

  return (
    <div>
      <div role="group" aria-label={t("Product type", "产品类别")} className="filter-options species-filters no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
        {CATS.map((c) => {
          const on = c.id === cat;
          const n = products.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setCat(c.id)}
              className={`relative h-11 shrink-0 rounded-[14px] px-4 text-[15px] font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.96] ${on ? "text-white" : "bg-ice text-deep hover:bg-[#D3E6F1]"}`}
            >
              {on && (
                <motion.span
                  layoutId="cat-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-[14px] bg-deep shadow-[0_8px_18px_-8px_rgba(10,61,92,0.6)]"
                />
              )}
              <span className="relative species-label">
                {t(c.label, c.zh)} <span className={on ? "text-white/70" : "text-muted"}>{n}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* keyed by category so switching tabs staggers fresh cards in */}
      <ul key={cat} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((p, i) => (
          <li key={p.slug} data-animate style={{ "--i": i % 5 } as CSSProperties}>
            <CatchCard product={p} className="h-full" />
          </li>
        ))}
      </ul>
    </div>
  );
}

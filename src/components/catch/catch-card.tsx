import type { Product } from "@/data/products";
import { useCatchPreview } from "./catch-preview";
import { useT } from "@/i18n/lang";

/** Decode the full photo ahead of the tap so the preview never waits on it. */
const warmed = new Set<string>();
const warm = (src: string) => {
  if (warmed.has(src)) return;
  warmed.add(src);
  const img = new Image();
  img.src = src;
  img.decode().catch(() => {});
};

/**
 * One species as a card. Hover (desktop) lifts it and reveals the cuts;
 * a tap grows it into the preview panel. Every hover effect is transform or
 * opacity only, so nothing repaints or re-lays-out while the panel animates.
 */
export function CatchCard({ product: p, className = "" }: { product: Product; className?: string }) {
  const { open } = useCatchPreview();
  const t = useT();

  return (
    <button
      type="button"
      data-card={p.slug}
      onClick={() => open(p.slug)}
      onPointerEnter={() => warm(p.image)}
      onPointerDown={() => warm(p.image)}
      onFocus={() => warm(p.image)}
      aria-haspopup="dialog"
      className={`group relative flex w-full rounded-[22px] text-left transition-[translate,scale] duration-500 ease-[var(--ease-out)] hover:z-10 hover:-translate-y-1.5 hover:scale-[1.03] active:scale-[0.98] active:duration-150 ${className}`}
    >
      {/* resting shadow, plus a deeper one that only fades in on hover (opacity = no repaint) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[22px] shadow-[0_2px_4px_rgba(10,61,92,0.05),0_12px_26px_-16px_rgba(10,61,92,0.35)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 shadow-[0_6px_12px_rgba(10,61,92,0.08),0_28px_46px_-22px_rgba(10,61,92,0.55)] transition-opacity duration-500 ease-[var(--ease-out)] group-hover:opacity-100"
      />
      <span data-card-body className="relative flex w-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[inset_0_0_0_1px_rgba(10,61,92,0.08)]">
        <span data-card-hero className="block bg-[radial-gradient(120%_90%_at_50%_20%,#ffffff_0%,#E1EFF7_60%,#CBE2F0_100%)] px-5 pt-5 pb-3">
          <img
            src={p.image}
            alt=""
            loading="lazy"
            decoding="async"
            width={300}
            height={300}
            className="mx-auto aspect-square w-full max-w-[200px] rounded-full object-cover shadow-[0_10px_18px_-8px_rgba(10,61,92,0.35)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-rotate-12"
          />
        </span>
        <span className="flex flex-1 flex-col px-4 pt-3 pb-4">
          <span data-card-name className="fish-name block text-[18px] text-deep">{p.name}</span>
          <span className="mt-1 block truncate text-[13px] italic text-muted">{p.scientific}</span>
          {/* cuts: always shown on touch screens; on hover screens the space is kept and the text fades in */}
          <span className="mt-2 line-clamp-2 text-[13px] font-medium text-deep/80 [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:transition-[opacity,translate] [@media(hover:hover)]:duration-500 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:translate-y-0 [@media(hover:hover)]:group-focus-visible:opacity-100">
            {t(`${p.forms.length} ${p.forms.length === 1 ? "cut" : "cuts"}: ${p.forms.join(", ")}`, `${p.forms.length} 种规格：${p.forms.join("、")}`)}
          </span>
        </span>
      </span>
    </button>
  );
}

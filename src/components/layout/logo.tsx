import logo from "@/assets/web/delsea-logo.webp";

/** The red D mark plus a quiet wordmark. Red appears only in the mark itself. */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const mark = size === "lg" ? "h-11" : "h-8";
  const word = size === "lg" ? "text-[26px]" : "text-[21px]";
  return (
    <span className="flex items-center gap-2.5">
      <img src={logo} alt="" width={120} height={176} className={`${mark} w-auto`} />
      <span className="flex flex-col leading-none">
        <span className={`headline ${word} tracking-[0.04em] text-deep`}>Delsea</span>
        <span className="mt-0.5 text-[11px] font-semibold tracking-[0.08em] text-harbour">Exports</span>
      </span>
    </span>
  );
}

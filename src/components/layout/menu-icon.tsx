/** Two lines that morph into an X. */
export function MenuIcon({ open }: { open: boolean }) {
  const line =
    "absolute left-0 h-[2px] rounded-full bg-current transition-all duration-200 ease-out motion-reduce:transition-none";
  return (
    <span className="relative block h-4 w-5" aria-hidden="true">
      <span className={`${line} w-5 ${open ? "top-[7px] rotate-45" : "top-[3px]"}`} />
      <span className={`${line} ${open ? "top-[7px] w-5 -rotate-45" : "top-[11px] w-3.5"}`} />
    </span>
  );
}

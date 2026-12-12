import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useUrlFilter } from "@/hooks/nav";
import { continents as baseContinents, project, totalCountries } from "./data";
import { useContinents, useT } from "@/i18n/lang";
import { PORT_ORIGIN, ROUTES } from "./routes";
import { useWorldLand } from "./use-world";

const REGION_IDS = ["all", ...baseContinents.map((c) => c.id)] as const;
/** Markets too small to show on a world map: marked with a filled dot at the port instead. */
const ISLANDS = new Set(["MU", "RE", "GP", "MQ"]);

/**
 * Light export map. Arcs draw out from Kochi to each buyer's port whenever the region changes;
 * hovering or tapping a country (on the map or in the list) lights up its route.
 * The chosen region lives in the URL (?region=), like the product filter.
 */
export function ExportMap() {
  const [active, setActive] = useUrlFilter<string>("region", "all", REGION_IDS);
  const [hot, setHot] = useState<string | null>(null);
  const continents = useContinents();
  const t = useT();

  const land = useWorldLand();
  // One clean arc from Kochi to each buyer's port (the last point of its route).
  const lanes = useMemo(() => {
    const o = project(PORT_ORIGIN[0], PORT_ORIGIN[1]);
    return Object.fromEntries(
      Object.entries(ROUTES).map(([code, pts]) => {
        const [la, ln] = pts[pts.length - 1];
        const p = project(la, ln);
        const mx = (o.x + p.x) / 2;
        const my = Math.min(o.y, p.y) - Math.abs(p.x - o.x) * 0.22 - 12;
        return [code, { d: `M${o.x} ${o.y} Q ${mx} ${my} ${p.x} ${p.y}`, end: p }];
      }),
    );
  }, []);

  const shown = active === "all" ? continents : continents.filter((c) => c.id === active);
  const countries = shown.flatMap((c) => c.countries);
  // the world map's shapes are named in English
  const byName = new Map(countries.map((k) => [k.en, k.code]));
  const o = project(PORT_ORIGIN[0], PORT_ORIGIN[1]);
  const hotName = countries.find((k) => k.code === hot)?.en;

  return (
    <div>
      <div role="group" aria-label={t("Region", "区域")} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
        {[{ id: "all", name: t("All regions", "全部区域"), n: totalCountries }, ...continents.map((c) => ({ id: c.id, name: c.name, n: c.countries.length }))].map((r) => {
          const on = r.id === active;
          return (
            <button
              key={r.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(r.id)}
              className={`relative h-11 shrink-0 rounded-[14px] px-4 text-[15px] font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.96] ${on ? "text-white" : "bg-ice text-deep hover:bg-[#D3E6F1]"}`}
            >
              {on && (
                <motion.span
                  layoutId="region-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-[14px] bg-deep shadow-[0_8px_18px_-8px_rgba(10,61,92,0.6)]"
                />
              )}
              <span className="relative">
                {r.name} <span className={on ? "text-white/70" : "text-muted"}>{r.n}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="-mx-5 mt-6 overflow-hidden bg-white md:mx-0 md:rounded-[20px] md:shadow-[inset_0_0_0_1px_rgba(10,61,92,0.12),0_16px_36px_-24px_rgba(10,61,92,0.45)]">
        <svg viewBox="0 30 1000 400" className="block h-auto w-full" role="img" aria-label={t(`Map of ${countries.length} export countries, with routes from Kochi to each buyer's port`, `${countries.length} 个出口国家的地图，标出从高知到各买家港口的航线`)}>
          {land?.map((c, i) => {
            const code = byName.get(c.name);
            const isHot = c.name === hotName;
            return (
              <path
                key={i}
                d={c.d}
                fill={isHot ? "#0A3D5C" : code ? "#02669E" : "#D3E6F1"}
                stroke="#fff"
                strokeWidth="0.6"
                style={{ transition: "fill 300ms ease" }}
                onMouseEnter={code ? () => setHot(code) : undefined}
                onMouseLeave={code ? () => setHot(null) : undefined}
                className={code ? "cursor-pointer" : undefined}
              />
            );
          })}
          {/* keyed by region: switching replays the draw-out from Cochin. The hovered lane is drawn last, on top. */}
          <g key={active}>
            {[...countries]
              .map((k, i) => ({ k, i }))
              .sort((u, v) => Number(u.k.code === hot) - Number(v.k.code === hot))
              .map(({ k, i }) => {
                const lane = lanes[k.code];
                if (!lane) return null;
                const isHot = k.code === hot;
                const island = ISLANDS.has(k.code);
                const delay = `${i * 45}ms`;
                return (
                  <g key={k.code}>
                    <path
                      d={lane.d}
                      pathLength={1}
                      fill="none"
                      stroke={isHot ? "#0A3D5C" : "#02669E"}
                      strokeWidth={isHot ? 2.4 : 1.2}
                      strokeOpacity={hot && !isHot ? 0.18 : 0.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        strokeDasharray: 1,
                        strokeDashoffset: 1,
                        animation: `draw 1.1s var(--ease-out) ${delay} forwards`,
                        transition: "stroke-opacity 300ms ease, stroke-width 300ms ease",
                      }}
                    />
                    <circle
                      cx={lane.end.x}
                      cy={lane.end.y}
                      r={isHot ? 5.5 : island ? 4.5 : 3}
                      fill={isHot ? "#0A3D5C" : island ? "#02669E" : "#fff"}
                      stroke={island && !isHot ? "#fff" : "#02669E"}
                      strokeWidth="1.5"
                      className="pop"
                      style={{ animationDelay: `calc(${delay} + 0.8s)`, transition: "r 250ms ease, fill 250ms ease" }}
                      onMouseEnter={() => setHot(k.code)}
                      onMouseLeave={() => setHot(null)}
                    >
                      <title>{`${k.name}: ${k.note ?? ""}`}</title>
                    </circle>
                  </g>
                );
              })}
          </g>
          <circle className="pulse" cx={o.x} cy={o.y} r="6" fill="#02669E" fillOpacity=".35" />
          <circle cx={o.x} cy={o.y} r="4.5" fill="#02669E" />
          <text x={o.x + 9} y={o.y + 18} fontSize="14" fontWeight="600" fill="#0A3D5C" fontFamily="Archivo, sans-serif">{t("Kochi", "高知")}</text>
        </svg>
      </div>

      <div className="mt-8 grid gap-x-10 md:grid-cols-2">
        {shown.map((c) => (
          <section key={`${active}-${c.id}`} aria-labelledby={`r-${c.id}`} className="mb-8" data-animate>
            <h2 id={`r-${c.id}`} className="headline flex items-baseline justify-between text-[30px] text-deep">
              {c.name}
              <span className="font-sans text-[15px] font-semibold normal-case text-muted">{t(`${c.countries.length} countries`, `${c.countries.length} 个国家`)}</span>
            </h2>
            <ul className="mt-3 border-t border-rule">
              {c.countries.map((k) => (
                <li key={k.code} className="border-b border-rule">
                  <button
                    type="button"
                    onMouseEnter={() => setHot(k.code)}
                    onMouseLeave={() => setHot(null)}
                    onFocus={() => setHot(k.code)}
                    onBlur={() => setHot(null)}
                    onClick={() => setHot((h) => (h === k.code ? null : k.code))}
                    aria-pressed={hot === k.code}
                    className="-mx-2 flex w-[calc(100%+16px)] justify-between gap-4 rounded-lg px-2 py-2.5 text-left text-[15px] transition-colors duration-200 hover:bg-ice aria-pressed:bg-ice"
                  >
                    <span className="font-medium">{k.name}</span>
                    {k.note && <span className="text-right text-muted">{k.note}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

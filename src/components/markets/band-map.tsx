import { continents, project } from "./data";
import { ROUTES } from "./routes";
import { useWorldLand } from "./use-world";

const EXPORT_NAMES = new Set(continents.flatMap((c) => c.countries.map((k) => k.name)));
const ISLANDS = ["MU", "RE", "GP", "MQ"];

/**
 * Quiet world map for the harbour-blue band: every continent in a faint wash,
 * export countries a little brighter. Purely decorative.
 */
export function BandMap() {
  const land = useWorldLand();
  if (!land) return null;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      // centred a little east of Greenwich so phones (which crop the sides) keep Europe, Africa, Asia and Kochi
      viewBox="40 40 1000 390"
      preserveAspectRatio="xMidYMid slice"
      className="band-map pointer-events-none absolute inset-0 h-full w-full"
    >
      {land.map((c, i) => (
        <path key={i} d={c.d} fill="#fff" fillOpacity={EXPORT_NAMES.has(c.name) ? 0.2 : 0.07} />
      ))}
      {ISLANDS.map((code) => {
        const [la, ln] = ROUTES[code][ROUTES[code].length - 1];
        const p = project(la, ln);
        return <circle key={code} cx={p.x} cy={p.y} r="3" fill="#fff" fillOpacity="0.2" />;
      })}
    </svg>
  );
}

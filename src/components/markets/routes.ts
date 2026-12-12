/**
 * Sea lanes from Cochin Port to each buyer's port, as [lat, lng] waypoints.
 * Routes follow the real passages ships take (round Sri Lanka and through Malacca
 * for East Asia, Hormuz for the Gulf, Bab-el-Mandeb + Suez for the Mediterranean,
 * Gibraltar for the Atlantic, the Cape for West Africa) and end at the port named
 * in data.ts. Drawn on an equirectangular map, so straight-ish segments are fine.
 */
type LL = [number, number];

const COCHIN: LL = [9.97, 76.24];

// ---- shared trunks ----------------------------------------------------------
/** round the tip of India and Sri Lanka, into the Strait of Malacca */
const MALACCA: LL[] = [COCHIN, [8.0, 76.6], [6.6, 78.2], [5.5, 80.6], [5.9, 92], [5.9, 96.5], [3.9, 99.6]];
const SINGAPORE: LL[] = [...MALACCA, [2.0, 102.4], [1.15, 104.0]];
const SOUTH_CHINA_SEA: LL[] = [...SINGAPORE, [8, 110], [16, 115.5]];
const TAIWAN_STRAIT: LL[] = [...SOUTH_CHINA_SEA, [22, 119], [23.6, 119.4], [25.5, 120.6]];

/** across the Arabian Sea to the Strait of Hormuz */
const HORMUZ: LL[] = [COCHIN, [11.5, 70], [20, 63], [24.9, 58.5], [26.4, 56.8]];

/** Arabian Sea → Gulf of Aden → Bab-el-Mandeb → Red Sea */
const RED_SEA: LL[] = [COCHIN, [11.2, 68], [12.6, 51], [12.0, 45.0], [12.6, 43.3], [15.5, 41.8], [20, 38.8]];
/** … → Suez Canal → Port Said */
const SUEZ: LL[] = [...RED_SEA, [24, 36.6], [27.5, 34], [29.6, 32.6], [31.3, 32.32]];
/** eastern Med → Sicily Channel */
const SICILY: LL[] = [...SUEZ, [33.3, 29], [34.0, 22], [36.4, 15.5], [37.4, 11.6]];
const WEST_MED: LL[] = [...SICILY, [37.6, 8.5]];
/** out through Gibraltar */
const GIBRALTAR: LL[] = [...WEST_MED, [37.3, 2], [36.3, -2.5], [35.95, -5.5], [36.0, -7.0]];
/** up the Atlantic coast into the English Channel */
const CHANNEL: LL[] = [...GIBRALTAR, [37, -10], [43.5, -10], [48.3, -6], [49.8, -2.5]];
const NORTH_SEA: LL[] = [...CHANNEL, [50.3, -0.5], [51.0, 1.6], [52.6, 3.6]];
/** across the Atlantic to the Caribbean */
const ATLANTIC: LL[] = [...GIBRALTAR, [33, -20], [24, -45]];

/** south through the Indian Ocean, west of the Maldives */
const INDIAN_OCEAN: LL[] = [COCHIN, [8, 75.0], [2, 75.5]];
/** round the Cape of Good Hope */
const CAPE: LL[] = [...INDIAN_OCEAN, [-20, 62], [-30, 40], [-35.5, 22], [-35.2, 18.0]];

// ---- per-country routes, keyed by ISO code; the last point is the port --------
export const ROUTES: Record<string, LL[]> = {
  // Asia
  MY: [...MALACCA, [3.0, 101.39]], // Port Klang
  TH: [...SINGAPORE, [5.5, 103.5], [10, 101.5], [13.08, 100.88]], // Laem Chabang
  VN: [...SINGAPORE, [6, 106], [10.0, 107.2], [10.75, 106.75]], // Ho Chi Minh City
  PH: [...SINGAPORE, [6.5, 110], [11.5, 117.5], [14.2, 120.4], [14.58, 120.95]], // Manila
  TW: [...SOUTH_CHINA_SEA, [21, 119.2], [22.58, 120.27]], // Kaohsiung
  CN: [...TAIWAN_STRAIT, [30.6, 122.3]], // Shanghai (Yangshan)
  KR: [...TAIWAN_STRAIT, [29, 124], [33, 127.5], [35.08, 129.05]], // Busan
  AE: [...HORMUZ, [25.9, 55.6], [25.01, 55.06]], // Jebel Ali
  IR: [...HORMUZ, [27.1, 56.25]], // Bandar Abbas
  SA: [...RED_SEA, [21.46, 39.15]], // Jeddah
  IL: [...SUEZ, [32.82, 34.99]], // Haifa
  TR: [...SUEZ, [33.3, 33.8], [35.4, 35.2], [36.6, 34.8], [36.78, 34.63]], // Mersin

  // Europe
  GR: [...SUEZ, [34.2, 27.5], [35.7, 26.7], [36.9, 24.6], [37.93, 23.62]], // Piraeus
  IT: [...SICILY, [38.6, 11.5], [40.5, 11.0], [42.6, 9.9], [44.1, 9.0], [44.4, 8.92]], // Genoa
  ES: [...WEST_MED, [37.8, 2.5], [38.5, 0.5], [39.44, -0.3]], // Valencia
  PT: [...GIBRALTAR, [37.0, -9.4], [38.65, -9.3]], // Lisbon
  FR: [...CHANNEL, [49.5, 0.05]], // Le Havre
  NL: [...NORTH_SEA, [51.95, 3.95]], // Rotterdam
  DE: [...NORTH_SEA, [53.8, 6.5], [54.0, 8.3], [53.55, 9.95]], // Hamburg
  LT: [...NORTH_SEA, [55, 5.5], [57.7, 9.5], [57.9, 10.8], [56.8, 11.8], [55.7, 12.75], [55.2, 14], [55.8, 19.5], [55.71, 21.12]], // Klaipeda

  // Africa
  TN: [...SICILY, [37.0, 10.6], [36.8, 10.3]], // Radès
  DZ: [...WEST_MED, [37.1, 4], [36.78, 3.07]], // Algiers
  CM: [...CAPE, [-30, 12], [-15, 8], [-2, 7], [2.5, 8.8], [4.03, 9.68]], // Douala
  MU: [...INDIAN_OCEAN, [-12, 62], [-19.6, 57.6], [-20.16, 57.5]], // Port Louis
  RE: [...INDIAN_OCEAN, [-12, 61], [-20.4, 55.4], [-20.94, 55.29]], // Le Port

  // North America & Caribbean
  GP: [...ATLANTIC, [17.5, -58], [16.23, -61.53]], // Pointe-à-Pitre
  MQ: [...ATLANTIC, [16, -58], [14.6, -61.07]], // Fort-de-France
  DO: [...ATLANTIC, [19.5, -58], [17.6, -65.5], [17.8, -68.5], [18.42, -69.63]], // Caucedo

  // Oceania
  AU: [COCHIN, [8.0, 76.6], [6.6, 78.2], [5.5, 80.6], [-10, 93], [-32, 111], [-35.8, 115.5], [-36.8, 125], [-38.6, 141], [-38.32, 144.65], [-37.84, 144.92]], // Melbourne
};

export const PORT_ORIGIN = COCHIN;

/** Smooth SVG path through projected points (Catmull-Rom → cubic Bézier). */
export function smoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

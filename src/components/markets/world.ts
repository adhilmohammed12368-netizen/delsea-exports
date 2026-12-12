import { geoEquirectangular, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";

type Topo = { type: "Topology"; objects: { countries: unknown }; arcs: number[][][] };
type Geo = { type: string; coordinates: number[][][][] | number[][][] };
type Feat = { properties: { name: string }; geometry: Geo };

const ALIASES: Record<string, string> = { "Dominican Rep.": "Dominican Republic" };

export type Land = { name: string; d: string };

/**
 * Country outlines on the same 1000 x 500 frame as project() in data.ts
 * (lng −180…180 → 0…1000, lat 90…−90 → 0…500). Antarctica dropped.
 * France keeps only its European polygons: the atlas folds French Guiana into
 * France, which would wrongly shade South America.
 */
export function buildLand(): Land[] {
  const topo = worldAtlas as unknown as Topo;
  const fc = feature(topo as never, topo.objects.countries as never) as unknown as { features: Feat[] };
  const proj = geoEquirectangular().scale(1000 / (2 * Math.PI)).translate([500, 250]);
  const path = geoPath(proj);
  return fc.features
    .filter((f) => f.properties.name !== "Antarctica")
    .map((f) => {
      let g = f.geometry;
      if (f.properties.name === "France" && g.type === "MultiPolygon") {
        const polys = (g.coordinates as number[][][][]).filter((poly) => poly[0][0][0] > -10);
        g = { type: "MultiPolygon", coordinates: polys };
      }
      return { name: ALIASES[f.properties.name] ?? f.properties.name, d: path(g as unknown as GeoPermissibleObjects) ?? "" };
    });
}

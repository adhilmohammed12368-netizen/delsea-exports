import { useEffect, useState } from "react";
import type { Land } from "./world";

let cache: Land[] | null = null;
let loading: Promise<Land[]> | null = null;

/** Country outlines, loaded in their own chunk (shared by the home band and the markets map). */
export function useWorldLand(): Land[] | null {
  const [land, setLand] = useState(cache);
  useEffect(() => {
    if (cache) return;
    let live = true;
    (loading ??= import("./world").then((m) => (cache = m.buildLand()))).then((l) => live && setLand(l));
    return () => {
      live = false;
    };
  }, []);
  return land;
}

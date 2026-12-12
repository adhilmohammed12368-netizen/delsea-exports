import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { continents, totalCountries } from "@/components/markets/data";
import { CountUp } from "@/components/motion/count-up";
import { BandMap } from "@/components/markets/band-map";

/** Flat harbour-blue block: the number is the headline. Each region opens on the map. */
export function MarketsBlock({ link = true }: { link?: boolean }) {
  return (
    <section aria-labelledby="markets-title" className="band relative isolate overflow-hidden bg-harbour text-white">
      <BandMap />
      <div className="wrap relative grid gap-10 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <h2 id="markets-title" data-animate className="headline display-lg">
            <CountUp to={totalCountries} /> countries from one port
          </h2>
          <p data-animate style={{ "--i": 1 } as CSSProperties} className="mt-5 max-w-[40ch] text-[17px] text-white">
            Every container leaves from Cochin Port, cold-chain tracked to buyers across {continents.length} regions.
          </p>
          {link && (
            <Link to="/markets" data-animate style={{ "--i": 2 } as CSSProperties} className="mt-6 inline-flex h-12 items-center btn btn-on-blue px-6">
              See the export map
            </Link>
          )}
        </div>
        <ul className="border-t border-white/35">
          {continents.map((c, i) => (
            <li key={c.id} data-animate style={{ "--i": i } as CSSProperties} className="border-b border-white/35">
              <Link
                to={`/markets?region=${c.id}`}
                className="group -mx-3 flex items-center justify-between gap-4 rounded-xl px-3 py-3.5 transition-colors duration-300 hover:bg-white/10"
              >
                <span className="headline text-[28px] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1.5">{c.name}</span>
                <span className="flex items-center gap-2 text-[15px] font-semibold">
                  {c.countries.length}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

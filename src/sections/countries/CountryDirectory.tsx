"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Close, Search } from "@/components/ui/icons";
import { COUNTRY_COUNT, destinationCountries, regions, searchCountries, type Region } from "@/data/countries";

type Props = { guides: Record<string, string> };

export function CountryDirectory({ guides }: Props) {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<Region | "All">("All");

  const list = useMemo(() => {
    const base = region === "All" ? destinationCountries : destinationCountries.filter((c) => c.region === region);
    return q.trim() ? searchCountries(base, q).sort((a, b) => a.name.localeCompare(b.name)) : base;
  }, [q, region]);

  const byLetter = useMemo(() => {
    const m = new Map<string, typeof list>();
    for (const c of list) {
      const L = c.name.normalize("NFD")[0].toUpperCase();
      m.set(L, [...(m.get(L) ?? []), c]);
    }
    return [...m.entries()];
  }, [list]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { All: destinationCountries.length };
    for (const r of regions) m[r] = destinationCountries.filter((c) => c.region === r).length;
    return m;
  }, []);

  return (
    <div>
      {/* Controls */}
      <div className="sticky top-[75px] z-20 -mx-5 border-y border-line bg-white/95 px-5 py-4 backdrop-blur md:-mx-8 md:px-8 lg:top-[81px] xl:-mx-10 xl:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative shrink-0 lg:w-72">
            <Search width={17} height={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-3" />
            <label htmlFor="country-q" className="sr-only">
              Search countries
            </label>
            <input
              id="country-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search a country, code or city"
              autoComplete="off"
              className="h-11 w-full rounded-[7px] border border-line bg-mist pr-9 pl-10 text-[0.95rem] focus:border-charcoal focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-ink-3 hover:bg-line hover:text-charcoal"
              >
                <Close width={15} height={15} />
              </button>
            )}
          </div>
          <div role="group" aria-label="Filter by region" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            {(["All", ...regions] as const).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={region === r}
                onClick={() => setRegion(r)}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[6px] border px-3 text-[0.84rem] font-medium transition-colors ${
                  region === r ? "border-charcoal bg-charcoal text-white" : "border-line text-ink-2 hover:border-charcoal/40"
                }`}
              >
                {r}
                <span className={`text-[0.72rem] tabular-nums ${region === r ? "text-white/60" : "text-ink-3"}`}>{counts[r]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-[0.85rem] text-ink-3" aria-live="polite">
        {list.length === destinationCountries.length
          ? `All ${COUNTRY_COUNT - 1} countries outside India`
          : `${list.length} ${list.length === 1 ? "country" : "countries"}`}
      </p>

      {list.length === 0 ? (
        <div className="mt-8 rounded-[var(--radius-panel)] border border-dashed border-line p-10 text-center">
          <p className="font-display text-lg font-semibold">No destination matches “{q}”.</p>
          <p className="mt-2 text-ink-2">Check the spelling or try the country&apos;s two-letter code. You can also ask our team directly.</p>
        </div>
      ) : (
        <div className="mt-6 columns-1 gap-10 sm:columns-2 lg:columns-3 xl:columns-4">
          {byLetter.map(([L, cs]) => (
            <section key={L} className="mb-7 break-inside-avoid">
              <h3 className="mb-2 flex items-center gap-3 font-display text-[1.25rem] font-semibold text-brand">
                {L}
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
              </h3>
              <ul>
                {cs.map((c) => {
                  const guide = guides[c.code];
                  return (
                    <li key={c.code}>
                      <Link
                        href={guide ?? `/request-a-quote?to=${c.code}`}
                        className="group flex items-center gap-3 rounded-[6px] py-1.5 pr-2 text-[0.95rem] text-charcoal hover:text-brand"
                      >
                        <span className="w-7 shrink-0 text-[0.68rem] font-bold tracking-wider text-ink-3 group-hover:text-brand">{c.code}</span>
                        <span className="min-w-0 flex-1">{c.name}</span>
                        {guide && (
                          <span className="rounded-[4px] bg-brand px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wider text-white uppercase">Guide</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

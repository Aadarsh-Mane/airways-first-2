import Image from "next/image";
import Link from "next/link";
import { SectionLabel } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { company, destinations, origin } from "@/data/site";

const regions = ["North America", "Europe", "Middle East", "Asia Pacific", "Africa"] as const;

export function GlobalNetwork() {
  return (
    <section aria-labelledby="network-title" className="relative overflow-hidden bg-charcoal py-20 text-white lg:py-28">
      <div className="wrap">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionLabel index="04" light>
              Global Network
            </SectionLabel>
            <h2 id="network-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
              Shipping Connections Across the World.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:self-end">
            <p className="leading-relaxed text-white/70">
              Exports from India to every major trade region, and import shipments brought in from{" "}
              {company.importCountries} countries. Below are the destinations our customers ship to most often.
            </p>
          </div>
        </div>

        {/* Map */}
        <figure className="reveal relative mt-12 lg:mt-16">
          <div className="relative aspect-[1000/440] w-full">
            <Image
              src="/images/world-dots.svg"
              alt=""
              fill
              sizes="100vw"
              className="opacity-30"
              unoptimized
            />
            {destinations.map((d) => (
              <span
                key={d.code}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${d.map.x}%`, top: `${d.map.y}%` }}
              >
                <span className="block size-2 rounded-full bg-white ring-[3px] ring-brand/70 sm:size-2.5" />
                <span
                  className={`absolute hidden text-[0.72rem] font-medium whitespace-nowrap text-white/80 lg:block ${
                    d.label === "left"
                      ? "top-1/2 right-4 -translate-y-1/2"
                      : d.label === "below"
                        ? "top-4 right-0"
                        : "top-1/2 left-4 -translate-y-1/2"
                  }`}
                >
                  {d.name}
                </span>
              </span>
            ))}
            <span
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${origin.map.x}%`, top: `${origin.map.y}%` }}
            >
              <span className="absolute inset-0 -m-2 rounded-full border border-brand sm:-m-3" />
              <span className="block size-3 rounded-full bg-brand sm:size-3.5" />
              <span className="absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-[4px] bg-brand px-2 py-0.5 text-[0.65rem] font-bold tracking-wider whitespace-nowrap sm:text-[0.7rem]">
                {origin.code} · {origin.name}
              </span>
            </span>
          </div>
          <figcaption className="mt-4 text-[0.78rem] text-white/45">
            Map shows frequently served destinations. Contact us for any country not listed.
          </figcaption>
        </figure>

        {/* Directory */}
        <div className="reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line-dark pt-10 md:grid-cols-3 lg:grid-cols-5">
          {regions.map((r) => (
            <div key={r}>
              <h3 className="text-[0.75rem] font-semibold tracking-[0.12em] text-brand uppercase">{r}</h3>
              <ul className="mt-3 space-y-2">
                {destinations
                  .filter((d) => d.region === r)
                  .map((d) => (
                    <li key={d.code} className="flex items-center gap-2.5 text-[0.95rem] text-white/85">
                      <span className="w-6 text-[0.7rem] font-bold text-white/40">{d.code}</span>
                      {d.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-[var(--radius-panel)] bg-charcoal-2 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <p className="font-display text-[1.1rem] font-medium">
            Shipping somewhere else? <span className="text-white/60">We ship to most countries worldwide.</span>
          </p>
          <Link
            href="#quote"
            className="inline-flex shrink-0 items-center gap-2 font-semibold text-white hover:text-white/80"
          >
            Check your destination <ArrowRight width={18} height={18} className="text-brand" />
          </Link>
        </div>
      </div>
    </section>
  );
}

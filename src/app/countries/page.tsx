import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { COUNTRY_COUNT, regions, destinationCountries } from "@/data/countries";
import { countryPages } from "@/data/country-pages";
import { company } from "@/data/site";
import { pageMetadata } from "@/lib/seo/metadata";
import { CountryDirectory } from "@/sections/countries/CountryDirectory";

export const metadata = pageMetadata(
  `International Courier to ${COUNTRY_COUNT} Countries from India`,
  `Courier, air freight and sea freight from India to ${COUNTRY_COUNT} countries — USA, UK, Canada, UAE, Australia, Europe, Africa and more. Search every destination and request a quote.`,
  "/countries",
);

export default function CountriesPage() {
  const guides = Object.fromEntries(countryPages.map((c) => [c.code, `/countries/${c.slug}`]));
  const digits = String(COUNTRY_COUNT).split("");

  return (
    <>
      {/* HERO — departures-board count over the dot map */}
      <section className="relative overflow-hidden bg-charcoal text-white">
        <Image src="/images/world-dots.svg" alt="" fill sizes="100vw" unoptimized className="object-cover object-center opacity-[0.16]" />
        <div className="wrap relative grid grid-cols-1 gap-12 pt-10 pb-16 lg:grid-cols-12 lg:pt-14 lg:pb-20">
          <div className="lg:col-span-7">
            <Breadcrumbs light items={[{ label: "Countries", href: "/countries" }]} />
            <h1 className="mt-10 text-[2.2rem] leading-[1.08] font-semibold sm:text-[3.1rem]">
              Shipping from India to {COUNTRY_COUNT} countries.
            </h1>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/70">
              Find your destination below, open a country guide, or go straight to a quotation. Every route is
              confirmed with the carrier, the goods and current regulations before you book.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#directory">
                Find your destination <ArrowRight width={18} height={18} className="rotate-90" />
              </ButtonLink>
              <ButtonLink href="/request-a-quote" tone="outline-light">
                Get a quote
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5 lg:self-end">
            <div className="rounded-[var(--radius-panel)] border border-white/10 bg-black/20 p-6 backdrop-blur-sm">
              <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-white/50 uppercase">Departures · BOM {company.shortName}</p>
              <p className="mt-4 flex items-end gap-4">
                <span className="flap-board is-home text-[4.2rem] sm:text-[5rem]" aria-hidden="true">
                  {digits.map((d, i) => (
                    <span key={i} className="flap-tile">
                      <span className="flap-char">{d}</span>
                    </span>
                  ))}
                </span>
                <span className="pb-2 text-[0.95rem] leading-snug text-white/70">
                  countries
                  <br />
                  on our list
                </span>
              </p>
              <dl className="mt-6 grid grid-cols-4 border-t border-white/10 pt-4 text-center">
                {regions.slice(0, 4).map((r) => (
                  <div key={r} className="flex flex-col px-1">
                    <dt className="order-2 mt-0.5 text-[0.66rem] leading-tight text-white/50">{r}</dt>
                    <dd className="order-1 font-display text-[1.25rem] font-semibold tabular-nums">
                      {destinationCountries.filter((c) => c.region === r).length}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDES */}
      <section className="bg-white py-20 lg:py-24" aria-labelledby="guides-title">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <h2 id="guides-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem] lg:col-span-6">
              Destination guides
            </h2>
            <p className="leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end">
              The countries our customers ship to most, with notes on customs, duties and the items to check before you
              pack.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            {countryPages.map((c) => (
              <li key={c.slug} className="bg-white">
                <Link href={`/countries/${c.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-mist sm:p-7">
                  <span className="flex items-center justify-between">
                    <span className="inline-grid h-9 w-12 place-items-center rounded-[6px] border border-line text-[0.8rem] font-bold tracking-wider transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      {c.code}
                    </span>
                    <ArrowUpRight width={20} height={20} className="text-ink-3 group-hover:text-brand" />
                  </span>
                  <span className="mt-10 font-display text-[1.3rem] font-semibold">Courier to {c.short}</span>
                  <span className="mt-2 text-[0.88rem] leading-relaxed text-ink-2">{c.cities.slice(0, 4).join(" · ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DIRECTORY */}
      <section id="directory" className="scroll-mt-24 border-t border-line bg-white pb-20 lg:pb-28" aria-labelledby="dir-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4 pt-16 pb-8">
            <h2 id="dir-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem]">
              Every destination, A–Z
            </h2>
            <p className="max-w-md text-[0.92rem] text-ink-2">Select a country to request a quote for it.</p>
          </div>
          <CountryDirectory guides={guides} />
          <p className="mt-10 max-w-3xl border-t border-line pt-6 text-[0.82rem] leading-relaxed text-ink-3">
            Service to every destination is subject to carrier availability, the nature of the goods, and international
            sanctions and import restrictions in force at the time of shipping. Our team confirms what is possible
            before you book.
          </p>
        </div>
      </section>

      {/* IMPORTS */}
      <section className="bg-brand text-white">
        <div className="wrap grid grid-cols-1 items-center gap-8 py-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-white/75">Inbound</p>
            <h2 className="mt-3 text-[1.7rem] leading-tight font-semibold sm:text-[2.2rem]">
              Importing into India? We bring shipments in from {company.importCountries} countries.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href="/services/import-shipment" tone="white">
              Import shipments <ArrowRight width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Pin } from "@/components/ui/icons";
import { COUNTRY_COUNT } from "@/data/countries";
import { company, differentiators, offices } from "@/data/site";
import { legalEntity } from "@/data/legal";
import { pageMetadata } from "@/lib/seo/metadata";
import { CorporateCta } from "@/sections/contact/CorporateCta";
import { ShippingProcess } from "@/sections/process/ShippingProcess";

export const metadata = pageMetadata(
  "About Us — International Courier & Freight Forwarding, Mumbai",
  "AIRWAYS FIRST is a Mumbai-based international courier and freight-forwarding company arranging courier, air, sea, road and rail logistics from offices in Andheri East and Dombivli.",
  "/about-us",
);

// Mode line-up: every image sits on one baseline so the fleet reads as a set.
const lineup = [
  { src: "/images/courier.webp", w: 883, h: 1048, label: "Courier", href: "/services/international-courier", width: "w-[9%]" },
  { src: "/images/plane-right.webp", w: 2117, h: 672, label: "Air", href: "/services/air-freight", width: "w-[27%]" },
  { src: "/images/ship.webp", w: 1749, h: 859, label: "Sea", href: "/services/sea-freight", width: "w-[24%]" },
  { src: "/images/road.webp", w: 1629, h: 779, label: "Road", href: "/services/road-freight", width: "w-[19%]" },
  { src: "/images/rail.webp", w: 1800, h: 826, label: "Rail", href: "/services/railway-freight", width: "w-[21%]" },
];

/*
 * Company history: the previous website mentions logistics services since 2001.
 * Add a "Since …" line here only after the client confirms it for the new brand.
 */

export default function AboutPage() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap pt-12 lg:pt-16">
          <Breadcrumbs items={[{ label: "About Us", href: "/about-us" }]} />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <h1 className="text-[2.3rem] leading-[1.06] font-semibold sm:text-[3.6rem] lg:col-span-9">
              We move documents, parcels and cargo between <span className="text-brand">India and the world.</span>
            </h1>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <p className="max-w-xl text-[1.08rem] leading-relaxed text-ink-2 lg:col-span-6">
              {company.name} is an international courier and freight-forwarding company based in Mumbai. We arrange
              the movement of shipments by air, sea, road and rail — and handle the paperwork that goes with them.
            </p>
            <p className="max-w-md text-[0.95rem] leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8">
              {legalEntity.brand} is a brand owned and operated by{" "}
              <strong className="font-semibold text-charcoal">{legalEntity.name}</strong>, incorporated in India on{" "}
              {legalEntity.incorporated} (CIN {legalEntity.cin}).{" "}
              <Link href="/company-information" className="font-semibold whitespace-nowrap text-brand hover:text-brand-dark">
                Company information →
              </Link>
            </p>
          </div>
        </div>

        {/* Fleet line-up */}
        <div className="wrap mt-14 lg:mt-20">
          <ul className="flex items-end justify-between gap-3 sm:gap-6" aria-label="Transport modes we arrange">
            {lineup.map((m) => (
              <li key={m.label} className={m.width}>
                <Link href={m.href} className="group block">
                  <Image src={m.src} alt="" width={m.w} height={m.h} sizes="30vw" className="h-auto w-full transition-transform duration-300 group-hover:-translate-y-1" />
                  <span className="sr-only">{m.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t-[3px] border-brand bg-charcoal text-white">
          <div className="wrap">
            <ul className="flex justify-between gap-3 py-4 sm:gap-6" aria-hidden="true">
              {lineup.map((m) => (
                <li key={m.label} className={`${m.width} text-[0.7rem] font-semibold tracking-[0.16em] text-white/60 uppercase`}>
                  {m.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bg-charcoal text-white">
          <div className="wrap">
            <dl className="grid grid-cols-2 gap-px border-t border-line-dark bg-line-dark lg:grid-cols-4">
              {[
                ["Offices", offices.map((o) => o.city).join(" · ")],
                ["Destinations", `${COUNTRY_COUNT} countries`],
                ["Imports from", `${company.importCountries} countries`],
                ["Office hours", company.hours],
              ].map(([k, v]) => (
                <div key={k} className="bg-charcoal py-6 pr-4 odd:pl-0 even:pl-5 lg:even:pl-6 lg:[&:nth-child(3)]:pl-6">
                  <dt className="text-[0.7rem] font-semibold tracking-[0.14em] text-brand uppercase">{k}</dt>
                  <dd className="mt-1.5 font-display text-[1.05rem] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-mist py-20 lg:py-28" aria-labelledby="what-title">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[0.75rem] font-semibold tracking-[0.14em] text-brand uppercase">What we do</p>
            <h2 id="what-title" className="mt-3 text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
              One desk for every way a shipment can travel.
            </h2>
          </div>
          <div className="space-y-5 text-[1.03rem] leading-relaxed text-ink-2 lg:col-span-6 lg:col-start-7">
            <p>
              Customers come to us with very different shipments: a student&apos;s documents for a university abroad, a
              carton of samples for a buyer in Europe, a pallet of spare parts that has to reach a plant overseas by
              Friday, a container of engineering goods leaving from an Indian port.
            </p>
            <p>
              What they have in common is that someone needs to choose the right mode, prepare the paperwork and stay
              with the shipment until it arrives. That is the job we do — international courier, air freight, sea
              freight and airport-to-airport cargo, import shipments into India, and road, rail and same-day transport
              within the country, with warehousing in between.
            </p>
            <p>
              Because every mode is arranged by the same team, the recommendation is based on your cargo and your
              deadline, not on the one service we happen to sell.
            </p>
            <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
              See all ten services <ArrowRight width={18} height={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="max-w-2xl text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
            How we work with customers
          </h2>
          <ul className="mt-14 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {differentiators.map((d) => (
              <li key={d.title} className="grid grid-cols-1 gap-2 border-t border-line py-7 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="font-display text-[1.08rem] font-semibold text-charcoal">{d.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-ink-2">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-t border-line">
        <ShippingProcess />
      </div>

      {/* Offices */}
      <section className="bg-mist py-20 lg:py-24" aria-labelledby="o-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="o-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem]">
              Where to find us
            </h2>
            <p className="mt-4 leading-relaxed text-ink-2">Two offices in the Mumbai region, both open {company.hours}.</p>
            <ButtonLink href="/contact-us" tone="outline" className="mt-7">
              Contact &amp; directions
            </ButtonLink>
          </div>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {offices.map((o) => (
              <li key={o.id} className="rounded-[var(--radius-panel)] bg-white p-7 ring-1 ring-line">
                <Pin width={22} height={22} className="text-brand" />
                <h3 className="mt-5 font-display text-[1.15rem] font-semibold">{o.name}</h3>
                <address className="mt-2 text-[0.94rem] leading-relaxed text-ink-2 not-italic">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CorporateCta />
    </>
  );
}

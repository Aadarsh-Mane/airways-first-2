import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Pin } from "@/components/ui/icons";
import { COUNTRY_COUNT } from "@/data/countries";
import { company, offices, yearsInBusiness } from "@/data/site";
import { legalEntity } from "@/data/legal";
import { pageMetadata } from "@/lib/seo/metadata";
import { CorporateCta } from "@/sections/contact/CorporateCta";
import { ShippingProcess } from "@/sections/process/ShippingProcess";

export const metadata = pageMetadata(
  `About Us, ${yearsInBusiness} Years in International Courier and Cargo`,
  "Airways International Private Limited started in 2000 as Airways Logistics. International courier, air and sea freight, road, rail, import, export and same day delivery from Mumbai.",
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

// Company history and services below were supplied by the client on 24 Dec 2026.
const whatWeDo = [
  { title: "International courier and express", href: "/services/international-courier" },
  { title: "Air freight and sea freight", href: "/services/air-freight" },
  { title: "Road and rail transport", href: "/services/road-freight" },
  { title: "Import and export", href: "/services/import-shipment" },
  { title: "Same day delivery, PAN India", note: "6-10 hours, airport to airport", href: "/services/same-day-delivery" },
];

const speciality = [
  {
    title: "Airport to airport express",
    text: "Delivery in 6-10 hours on selected routes. This depends on flight availability and operational conditions.",
  },
  {
    title: "Urgent and critical shipments",
    text: "We take special care of urgent parcels, documents and shipments that have a fixed time.",
  },
  {
    title: "All major Indian airports",
    text: "Fast and reliable service between the major airports in India.",
  },
  {
    title: "Service as per your need",
    text: "We work with companies, exporters and individuals, and plan the shipment as per their requirement.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap pt-12 lg:pt-16">
          <Breadcrumbs items={[{ label: "About Us", href: "/about-us" }]} />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <h1 className="text-[2.3rem] leading-[1.06] font-semibold sm:text-[3.6rem] lg:col-span-9">
              {yearsInBusiness} years of experience in international courier and cargo
            </h1>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <p className="max-w-xl text-[1.08rem] leading-relaxed text-ink-2 lg:col-span-6">
              We started in {company.foundedYear} as Airways Logistics. In 2024 we became Airways International Private Limited. We send courier and cargo from India to countries all over the world.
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
          <ul className="flex items-end justify-between gap-3 sm:gap-6" aria-label="Our services">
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
                ["We ship to", `${COUNTRY_COUNT} countries`],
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

      {/* History */}
      <section className="bg-white py-16 lg:py-24" aria-labelledby="history-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 id="history-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem] lg:col-span-4">
            Our company
          </h2>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-0 lg:col-span-8">
            <li className="border-t-[3px] border-charcoal pt-5 sm:pr-8">
              <p className="font-display text-[2.4rem] leading-none font-semibold text-charcoal tabular-nums">{company.foundedYear}</p>
              <p className="mt-4 font-display text-[1.15rem] font-semibold">Airways Logistics</p>
              <p className="mt-2 leading-relaxed text-ink-2">We started the business under this name.</p>
            </li>
            <li className="border-t-[3px] border-brand pt-5 sm:pl-8">
              <p className="font-display text-[2.4rem] leading-none font-semibold text-brand tabular-nums">2024</p>
              <p className="mt-4 font-display text-[1.15rem] font-semibold">{legalEntity.name}</p>
              <p className="mt-2 leading-relaxed text-ink-2">
                We registered as a private limited company. {legalEntity.brand} is our brand.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-mist py-16 lg:py-24" aria-labelledby="what-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="what-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
              What we do
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-ink-2">
              With {yearsInBusiness} years of experience, we provide reliable courier and cargo service from India to other
              countries.
            </p>
          </div>
          <ul className="border-t-2 border-charcoal lg:col-span-8">
            {whatWeDo.map((w) => (
              <li key={w.title} className="border-b border-charcoal/15">
                <Link href={w.href} className="group flex items-center justify-between gap-6 py-5">
                  <span>
                    <span className="block font-display text-[1.15rem] font-semibold group-hover:text-brand sm:text-[1.3rem]">{w.title}</span>
                    {w.note && <span className="mt-1 block text-ink-2">{w.note}</span>}
                  </span>
                  <ArrowRight width={20} height={20} className="shrink-0 text-ink-3 group-hover:text-brand" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Speciality */}
      <section className="bg-charcoal py-16 text-white lg:py-24" aria-labelledby="special-title">
        <div className="wrap">
          <h2 id="special-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
            Our speciality
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {speciality.map((d) => (
              <li key={d.title} className="border-t border-white/25 py-7">
                <h3 className="font-display text-[1.2rem] font-semibold">{d.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-white/75">{d.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-white/25 pt-8 font-display text-[1.15rem] font-medium">
            {legalEntity.name}, Connecting India to the World Since {company.foundedYear}.
          </p>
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
              Our offices
            </h2>
            <p className="mt-4 leading-relaxed text-ink-2">We have two offices, in Andheri East and Dombivli East. Both are open {company.hours}.</p>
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

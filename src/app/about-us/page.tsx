import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { LogoLockup } from "@/components/brand/Logo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight, Mail, Phone, WhatsApp } from "@/components/ui/icons";
import { COUNTRY_COUNT } from "@/data/countries";
import { legalEntity } from "@/data/legal";
import { company, offices, origin, yearsInBusiness } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { pageMetadata } from "@/lib/seo/metadata";
import { CorporateCta } from "@/sections/contact/CorporateCta";

export const metadata = pageMetadata(
  `About Us, ${yearsInBusiness} Years in International Courier and Cargo`,
  "AIRWAYS FIRST, in courier and cargo since 2000. International courier, air and sea freight, road, rail, import, export and same day delivery from Mumbai.",
  "/about-us",
);

// Company history and services below were supplied by the client on 24 Dec 2026.
const whatWeDo = [
  { title: "International courier", note: "Documents and parcels, sent from India to other countries.", href: "/services/international-courier" },
  { title: "Air and sea freight", note: "Commercial cargo by air when it is urgent, by sea when it is heavy.", href: "/services/air-freight" },
  { title: "Road and rail", note: "Cargo between cities, factories, ports and warehouses in India.", href: "/services/road-freight" },
  { title: "Import and export", note: "We send shipments out of India and bring shipments into India.", href: "/services/import-shipment" },
  { title: "Same day delivery", note: "PAN India in 6-10 hours, by air, airport to airport.", href: "/services/same-day-delivery" },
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

/** One container for every year in business. A new one is added automatically each January. */
const years = Array.from({ length: yearsInBusiness }, (_, i) => company.foundedYear + i);
const registeredYear = Number(legalEntity.incorporatedIso.slice(0, 4));
const paint = ["#8d949c", "#c5c9ce", "#2a2f35", "#aab0b7", "#5f666f"];
const containerStyle = (year: number, i: number): CSSProperties => {
  const marked = year === company.foundedYear || year === registeredYear || i === years.length - 1;
  const background = marked ? "#e31b23" : paint[(i * 3 + Math.floor(i / 9)) % paint.length];
  const light = background === "#c5c9ce" || background === "#aab0b7";
  return { "--paint": background, color: light ? "#1f2328" : "#fff" } as CSSProperties;
};

/** One box of the company waybill. */
function Cell({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`waybill-cell ${className}`}>
      <dt className="text-[0.68rem] font-semibold tracking-[0.1em] text-ink-2 uppercase">{label}</dt>
      <dd className="mt-2 text-[1rem] leading-snug font-medium text-charcoal">{children}</dd>
    </div>
  );
}

const BARS = [3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 3, 1, 4, 1, 2, 1, 3, 2, 1, 1, 4, 2];

function YardPicture() {
  const alt = "Container yard lane with AIRWAYS FIRST containers stacked on both sides and a yard crane at the end";
  const common = { alt, sizes: "100vw", quality: 90, priority: true };
  const desktop = getImageProps({ ...common, src: "/images/about-yard.webp", width: 2400, height: 1650 }).props;
  const { srcSet, ...mobile } = getImageProps({ ...common, src: "/images/about-yard-mobile.webp", width: 1080, height: 1500 }).props;
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktop.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...mobile} srcSet={srcSet} className="yard-img" />
    </picture>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* The visitor walks down the yard lane as they scroll (CSS only, switched off for reduced motion) */}
      <section className="yard" aria-labelledby="about-title">
        <div className="yard-stage">
          <YardPicture />
          <div className="yard-copy wrap pt-6 md:pt-10 lg:pt-11">
            <Breadcrumbs items={[{ label: "About Us", href: "/about-us" }]} />
            <h1 id="about-title" className="mt-5 max-w-[17ch] text-[2.05rem] leading-[1.08] font-semibold sm:text-[2.9rem] lg:max-w-[19ch] lg:mt-7 lg:text-[clamp(2.3rem,3.45vw,3.9rem)]">
              {yearsInBusiness} years of experience in international courier and cargo
            </h1>
            <p className="mt-4 max-w-[34ch] leading-relaxed text-charcoal/80 sm:text-[1.05rem] lg:max-w-[40ch]">
              We started in {company.foundedYear} as Airways Logistics. We send courier and cargo from India to countries all over the world.
            </p>
          </div>
        </div>
      </section>

      {/* Business details, set out like an air waybill */}
      <section className="waybill-section" aria-labelledby="details-title">
        <div className="wrap">
          <div className="waybill">
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-b-2 border-charcoal px-5 py-6 sm:px-8 sm:py-7">
              <h2 id="details-title" className="text-[1.6rem] leading-tight font-semibold sm:text-[2.1rem]">
                Business details
              </h2>
              <div className="flex items-center gap-8">
                <span className="hidden h-10 items-stretch gap-[2px] md:flex" aria-hidden="true">
                  {BARS.map((w, i) => (
                    <span key={i} className="bg-charcoal" style={{ width: w }} />
                  ))}
                </span>
                <LogoLockup className="h-12 sm:h-14" />
              </div>
            </div>

            <dl className="waybill-grid">
              <Cell label="Company" className="max-sm:col-span-2 lg:col-span-5">
                <span className="font-display text-[1.5rem] font-semibold sm:text-[1.8rem]">{company.name}</span>
              </Cell>
              <Cell label="In business since" className="lg:col-span-3">
                <span className="font-display text-[1.5rem] font-semibold text-brand sm:text-[1.8rem]">{company.foundedYear}</span>
              </Cell>
              <Cell label="Type of company" className="lg:col-span-4">
                Private limited company, registered in {registeredYear}
              </Cell>

              <Cell label="From" className="lg:col-span-3">
                <span className="block font-display text-[2.4rem] leading-none font-semibold sm:text-[3rem]">{origin.code}</span>
                <span className="mt-2 block text-[0.94rem] text-ink-2">{origin.name}, India</span>
              </Cell>
              <Cell label="To" className="lg:col-span-4">
                <span className="block font-display text-[2.4rem] leading-none font-semibold sm:text-[3rem]">{COUNTRY_COUNT}</span>
                <Link href="/countries" className="mt-2 inline-flex items-center gap-1.5 text-[0.94rem] text-ink-2 underline underline-offset-4 hover:text-brand">
                  countries, see the list
                </Link>
              </Cell>
              <Cell label="Nature of business" className="max-sm:col-span-2 lg:col-span-5">
                International courier, air freight, sea freight, import and export, road and rail transport, same day delivery, warehousing
              </Cell>

              <Cell label="GSTIN" className="max-sm:col-span-2 lg:col-span-4">
                <span className="font-semibold tracking-wide tabular-nums">{legalEntity.gstin}</span>
              </Cell>
              <Cell label="CIN" className="max-sm:col-span-2 lg:col-span-4">
                <span className="font-semibold tracking-wide tabular-nums">{legalEntity.cin}</span>
              </Cell>
              <Cell label="Certificates" className="max-sm:col-span-2 lg:col-span-4">
                <Link href="/company-information" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
                  View GST and incorporation <ArrowRight width={17} height={17} />
                </Link>
              </Cell>

              <Cell label="Office hours" className="lg:col-span-3">
                {company.hours}
              </Cell>
              <Cell label="Phone" className="lg:col-span-4">
                <a href={company.phoneHref} className="hover:text-brand">
                  {company.phoneDisplay}
                </a>
              </Cell>
              <Cell label="Email" className="max-sm:col-span-2 lg:col-span-5">
                <a href={`mailto:${company.email}`} className="break-all hover:text-brand">
                  {company.email}
                </a>
              </Cell>
            </dl>
          </div>
        </div>
      </section>

      {/* History: a stack of containers, one per year */}
      <section className="overflow-x-clip bg-white pt-20 lg:pt-28" aria-labelledby="history-title">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
            <h2 id="history-title" className="text-[2rem] leading-[1.1] font-semibold sm:text-[2.8rem] lg:col-span-4">
              Working since {company.foundedYear}
            </h2>
            <ol className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
              {[
                [String(company.foundedYear), "We started the business as Airways Logistics."],
                [String(registeredYear), "We registered as a private limited company."],
                ["Today", "We work as AIRWAYS FIRST, from Mumbai, Navi Mumbai, Thane and Pune."],
              ].map(([when, what]) => (
                <li key={when}>
                  <p className="font-display text-[1.5rem] leading-none font-semibold text-brand">{when}</p>
                  <p className="mt-3 max-w-[30ch] leading-relaxed text-ink-2">{what}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="sr-only">A stack of {yearsInBusiness} containers, one for each year in business.</p>
          <div className="year-stack mt-12 lg:mt-16" aria-hidden="true">
            {years.map((y, i) => (
              <span key={y} className="year-box" style={{ ...containerStyle(y, i), "--i": i } as CSSProperties}>
                {y}
              </span>
            ))}
          </div>
        </div>
        <div className="h-[3px] bg-brand" aria-hidden="true" />
      </section>

      {/* What we do */}
      <section className="bg-mist py-20 lg:py-28" aria-labelledby="what-title">
        <div className="wrap">
          <h2 id="what-title" className="text-[2rem] leading-[1.1] font-semibold sm:text-[2.8rem]">
            What we do
          </h2>
          <ul className="mt-10 border-t-2 border-charcoal lg:mt-14">
            {whatWeDo.map((w) => (
              <li key={w.title} className="border-b border-charcoal/20">
                <Link href={w.href} className="service-row group">
                  <span className="font-display text-[1.45rem] leading-tight font-semibold sm:text-[2rem] lg:col-span-6 lg:text-[2.5rem]">{w.title}</span>
                  <span className="leading-relaxed text-ink-2 transition-colors group-hover:text-white group-focus-visible:text-white lg:col-span-5">{w.note}</span>
                  <ArrowRight width={28} height={28} className="hidden justify-self-end text-brand transition-colors group-hover:text-white group-focus-visible:text-white lg:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Speciality, inside the cargo shed */}
      <section className="shed" aria-labelledby="special-title">
        <Image
          src="/images/about-cargo-shed.webp"
          alt="Cargo shed with a row of AIRWAYS FIRST air cargo containers ready to load"
          width={2160}
          height={1170}
          sizes="(min-width: 1024px) 100vw, 180vw"
          quality={90}
          className="shed-img"
        />
        <div className="wrap relative flex min-h-[inherit] flex-col justify-between gap-64 py-20 sm:gap-72 lg:py-24">
          <h2 id="special-title" className="max-w-[16ch] text-[2rem] leading-[1.1] font-semibold sm:text-[2.8rem] lg:text-[3.4rem]">
            Urgent cargo is our speciality
          </h2>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {speciality.map((d) => (
              <li key={d.title}>
                <h3 className="font-display text-[1.12rem] leading-snug font-semibold">{d.title}</h3>
                <p className="mt-2.5 text-[0.96rem] leading-relaxed text-white/80">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Offices */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="o-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="o-title" className="text-[2rem] leading-[1.1] font-semibold sm:text-[2.8rem]">
              Visit our offices
            </h2>
            <p className="text-ink-2">Both are open {company.hours}.</p>
          </div>
          <ul className="mt-10 grid grid-cols-1 border-t-2 border-charcoal md:grid-cols-2 lg:mt-14">
            {offices.map((o, i) => (
              <li key={o.id} className={`py-9 lg:py-12 ${i ? "border-t border-line md:border-t-0 md:border-l md:pl-10 lg:pl-14" : "md:pr-10"}`}>
                <h3 className="font-display text-[1.7rem] leading-none font-semibold sm:text-[2.2rem]">{o.city}</h3>
                <address className="mt-5 leading-relaxed text-ink-2 not-italic">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
                  Open in Google Maps <ArrowUpRight width={18} height={18} />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-8">
            <ButtonLink href={company.phoneHref}>
              <Phone width={18} height={18} /> {company.phoneDisplay}
            </ButtonLink>
            <ButtonLink tone="outline" href={whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, I want to know more about your services.")} target="_blank" rel="noopener noreferrer">
              <WhatsApp width={18} height={18} /> WhatsApp
            </ButtonLink>
            <ButtonLink tone="outline" href={`mailto:${company.email}`}>
              <Mail width={18} height={18} /> Email us
            </ButtonLink>
          </div>
        </div>
      </section>

      <CorporateCta />
    </>
  );
}

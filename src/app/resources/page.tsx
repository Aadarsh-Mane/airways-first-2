import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight, ArrowUpRight, Check, Close } from "@/components/ui/icons";
import { articles } from "@/data/blog";
import { pageMetadata } from "@/lib/seo/metadata";
import { WeightCalculator } from "@/sections/resources/WeightCalculator";

export const metadata = pageMetadata(
  "Shipping Resources — Weight Calculator, Packing Guide & Glossary",
  "Practical guides for shipping internationally from India: volumetric weight calculator, packing guidelines, prohibited and restricted items, and a glossary of logistics terms.",
  "/resources",
);

const packing = [
  ["Use a strong, rigid box", "Double-wall cartons for anything heavy or fragile. Avoid reusing boxes that have lost their strength."],
  ["Fill every gap", "Contents should not move when the box is shaken. Use bubble wrap, foam or crumpled paper."],
  ["Wrap items separately", "Fragile items wrapped individually and kept away from the box walls."],
  ["Seal liquids twice", "Tape the cap, place in a sealed bag, then pack upright with absorbent material."],
  ["Tape the H", "Seal the centre seam and both edges, top and bottom, with strong packing tape."],
  ["Remove old labels", "Old barcodes and addresses confuse scanners. Leave only the new shipping label."],
];

const prohibited = [
  "Explosives, fireworks and ammunition",
  "Weapons and replicas",
  "Narcotics and illegal substances",
  "Currency, bullion and negotiable instruments",
  "Counterfeit and pirated goods",
  "Items banned by the destination country",
];
const restricted = [
  "Medicines and supplements",
  "Food, spices and homemade items",
  "Lithium batteries and electronics",
  "Perfumes, aerosols and flammables",
  "Chemicals, liquids and powders",
  "Plants, seeds and animal products",
];

const glossary: [string, string][] = [
  ["AWB", "Air waybill — the transport document and tracking number for an air or courier shipment."],
  ["B/L", "Bill of lading — the transport document for sea freight, also a document of title for the goods."],
  ["Bill of entry", "The declaration filed with Indian customs to clear imported goods."],
  ["CBM", "Cubic metre — the unit used to measure cargo volume for sea, road and rail freight."],
  ["Chargeable weight", "The higher of actual and volumetric weight; the figure the price is based on."],
  ["DG", "Dangerous goods — materials classified as hazardous for transport."],
  ["EORI", "Economic Operators Registration and Identification number, used by businesses importing into the UK and EU."],
  ["FCL / LCL", "Full container load (one shipper's cargo fills a container) / less than container load (cargo shares a container)."],
  ["HS code", "Harmonised System code — the international number that classifies a product for customs and duty."],
  ["IEC", "Importer Exporter Code — the registration Indian businesses need to import and export commercially."],
  ["Incoterms", "Standard trade terms (such as EXW, FOB, CIF, DAP, DDP) that set who pays for and is responsible for each leg."],
  ["MSDS / SDS", "Material safety data sheet — the manufacturer's document describing a product's hazards and handling."],
  ["Shipping bill", "The declaration filed with Indian customs for exported goods."],
];

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap grid grid-cols-1 gap-10 pt-12 pb-14 lg:grid-cols-12 lg:pt-16 lg:pb-16">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ label: "Resources", href: "/resources" }]} />
            <h1 className="mt-8 text-[2.1rem] leading-[1.1] font-semibold sm:text-[3rem]">Ship with fewer surprises.</h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              Tools and plain-language guidance for sending documents, parcels and cargo abroad — before you pack, not
              after the shipment is held.
            </p>
          </div>
          <nav aria-label="On this page" className="self-end lg:col-span-4 lg:col-start-9">
            <ul className="border-t-2 border-charcoal text-[0.95rem]">
              {[
                ["#calculator", "Weight calculator"],
                ["#packing", "Packing guidelines"],
                ["#items", "Prohibited & restricted items"],
                ["#glossary", "Glossary"],
                ["/documents", "Shipping documents"],
                ["/blog", "Articles"],
              ].map(([href, t]) => (
                <li key={href} className="border-b border-line">
                  <Link href={href} className="group flex items-center justify-between py-3 font-medium hover:text-brand">
                    {t}
                    <ArrowRight width={16} height={16} className={`text-ink-3 group-hover:text-brand ${href.startsWith("#") ? "rotate-90" : ""}`} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section id="calculator" className="scroll-mt-24 border-t border-line bg-white py-16 lg:py-20" aria-labelledby="calc-title">
        <div className="wrap">
          <div className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <h2 id="calc-title" className="text-[1.7rem] leading-tight font-semibold sm:text-[2.2rem] lg:col-span-6">
              Volumetric weight calculator
            </h2>
            <p className="leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8">
              Carriers charge for space as well as weight. Enter your box size to see the weight you will be charged
              for.{" "}
              <Link href="/blog/volumetric-weight-explained" className="font-semibold text-brand hover:text-brand-dark">
                How it works
              </Link>
            </p>
          </div>
          <WeightCalculator />
        </div>
      </section>

      <section id="packing" className="scroll-mt-24 bg-mist py-20 lg:py-24" aria-labelledby="pack-title">
        <div className="wrap">
          <h2 id="pack-title" className="text-[1.7rem] leading-tight font-semibold sm:text-[2.2rem]">
            Packing guidelines
          </h2>
          <ol className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {packing.map(([t, s]) => (
              <li key={t} className="border-t border-charcoal/20 py-6">
                <h3 className="font-display text-[1.08rem] font-semibold">{t}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-ink-2">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="items" className="scroll-mt-24 bg-white py-20 lg:py-24" aria-labelledby="items-title">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <h2 id="items-title" className="text-[1.7rem] leading-tight font-semibold sm:text-[2.2rem] lg:col-span-6">
              Prohibited &amp; restricted items
            </h2>
            <p className="leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8">
              Lists differ by carrier and destination. These are the common categories — tell us exactly what you are
              sending and we will confirm.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[var(--radius-panel)] bg-charcoal p-7 text-white sm:p-8">
              <h3 className="flex items-center gap-3 font-display text-[1.15rem] font-semibold">
                <span className="inline-grid size-8 place-items-center rounded-full bg-brand">
                  <Close width={16} height={16} />
                </span>
                Not accepted
              </h3>
              <ul className="mt-6 divide-y divide-line-dark">
                {prohibited.map((x) => (
                  <li key={x} className="py-3 text-white/85">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-panel)] p-7 ring-1 ring-line sm:p-8">
              <h3 className="flex items-center gap-3 font-display text-[1.15rem] font-semibold">
                <span className="inline-grid size-8 place-items-center rounded-full bg-mist text-brand">
                  <Check width={16} height={16} />
                </span>
                Accepted with conditions
              </h3>
              <ul className="mt-6 divide-y divide-line">
                {restricted.map((x) => (
                  <li key={x} className="py-3 text-charcoal">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="glossary" className="scroll-mt-24 border-t border-line bg-white py-20 lg:py-24" aria-labelledby="g-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="g-title" className="text-[1.7rem] leading-tight font-semibold sm:text-[2.2rem] lg:sticky lg:top-32">
              Glossary of shipping terms
            </h2>
          </div>
          <dl className="lg:col-span-8">
            {glossary.map(([t, d]) => (
              <div key={t} className="grid grid-cols-1 gap-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-display font-semibold text-charcoal">{t}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-ink-2">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-24" aria-labelledby="art-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="art-title" className="text-[1.7rem] leading-tight font-semibold sm:text-[2.2rem]">
              Read next
            </h2>
            <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
              All articles <ArrowRight width={18} height={18} />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`} className="group flex h-full flex-col rounded-[var(--radius-panel)] bg-white p-6 ring-1 ring-line transition-shadow hover:shadow-[0_20px_40px_-24px_rgb(31_35_40/0.4)]">
                  <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-brand uppercase">{a.category}</span>
                  <span className="mt-4 font-display text-[1.15rem] leading-snug font-semibold group-hover:text-brand">{a.title}</span>
                  <span className="mt-auto flex items-center justify-between pt-8 text-[0.82rem] text-ink-3">
                    {a.minutes} min read <ArrowUpRight width={18} height={18} className="group-hover:text-brand" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

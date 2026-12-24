import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight, ArrowUpRight, Check, Close } from "@/components/ui/icons";
import { articles } from "@/data/blog";
import { pageMetadata } from "@/lib/seo/metadata";
import { WeightCalculator } from "@/sections/resources/WeightCalculator";

export const metadata = pageMetadata(
  "Weight Calculator, Packing Guide and Shipping Terms",
  "Volumetric weight calculator, packing guide, items not allowed and common shipping terms for sending shipments from India.",
  "/resources",
);

const packing = [
  ["Use a strong, rigid box", "Use a double-wall carton for heavy or fragile items. Do not use old, weak boxes."],
  ["Fill the empty space", "Items should not move when you shake the box. Use bubble wrap, foam or paper."],
  ["Wrap items separately", "Wrap each fragile item and keep it away from the sides of the box."],
  ["Pack liquids carefully", "Tape the cap, put the bottle in a sealed bag and keep it upright."],
  ["Tape the box well", "Use strong tape on the centre and both sides, top and bottom."],
  ["Remove old labels", "Remove old barcodes and addresses. Keep only the new label."],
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
  "Healthcare products and supplements",
  "Food, spices and homemade items",
  "Lithium batteries and electronics",
  "Perfumes, aerosols and flammables",
  "Chemicals, liquids and powders",
  "Plants, seeds and animal products",
];

const glossary: [string, string][] = [
  ["AWB", "Air waybill. The document and tracking number for an air or courier shipment."],
  ["B/L", "Bill of lading. The document for sea freight. It also shows who has the right to the goods."],
  ["Bill of entry", "The document filed with Indian customs for imports."],
  ["CBM", "Cubic metre. Used to measure the volume of cargo."],
  ["Chargeable weight", "Actual or volume weight (L×W×H in cm ÷ 5,000), whichever is higher. The price is based on this."],
  ["DG", "Dangerous goods. Items that are hazardous to transport."],
  ["EORI", "Registration number that companies need to import into the UK and EU."],
  ["FCL / LCL", "Full container load: your cargo uses the whole container. Less than container load: your cargo shares a container."],
  ["HS code", "International code number of a product, used by customs to decide duty."],
  ["IEC", "Importer Exporter Code. Indian companies need it for commercial import and export."],
  ["Incoterms", "Trade terms such as EXW, FOB, CIF, DAP and DDP. They decide who pays for which part of the shipment."],
  ["MSDS / SDS", "Safety data sheet from the manufacturer. Shows the hazards and how to handle the product."],
  ["Shipping bill", "The document filed with Indian customs for exports."],
];

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap grid grid-cols-1 gap-10 pt-12 pb-14 lg:grid-cols-12 lg:pt-16 lg:pb-16">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ label: "Resources", href: "/resources" }]} />
            <h1 className="mt-8 text-[2.1rem] leading-[1.1] font-semibold sm:text-[3rem]">Shipping help and tools</h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              Check the weight, packing and documents before you send your shipment.
            </p>
          </div>
          <nav aria-label="On this page" className="self-end lg:col-span-4 lg:col-start-9">
            <ul className="border-t-2 border-charcoal text-[0.95rem]">
              {[
                ["#calculator", "Weight calculator"],
                ["#packing", "Packing guidelines"],
                ["#items", "Prohibited & restricted items"],
                ["#glossary", "Shipping terms"],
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
              Actual or volume weight, whichever is higher, is charged. Enter the box size to check.{" "}
              <Link href="/blog/volumetric-weight-explained" className="font-semibold text-brand hover:text-brand-dark">
                See an example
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
              Rules are different for each country and carrier. This is a general list. Tell us what you are sending and we will confirm.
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
              Shipping terms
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
              Articles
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

import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { pageMetadata } from "@/lib/seo/metadata";
import { CorporateCta } from "@/sections/contact/CorporateCta";

export const metadata = pageMetadata(
  "Industries & Cargo We Handle — Engineering, Chemicals, Textiles, Pharma",
  "Logistics for engineering goods, chemicals, textiles and garments, iron and steel, pharmaceuticals, food and agricultural products, electronics and automobile parts from India.",
  "/industries",
);

type Mode = "Courier" | "Air" | "Sea" | "Road" | "Rail";
type Cat = { id: string; title: string; cargo: string; modes: Mode[]; docs: string; controlled?: boolean };

/*
 * Taken from the cargo categories on the existing website. The client must confirm every
 * category — especially dangerous goods and petroleum products — before launch.
 */
const groups: { name: string; items: Cat[] }[] = [
  {
    name: "Industrial",
    items: [
      { id: "engineering", title: "Engineering goods", cargo: "Machined parts, tools, components and assemblies", modes: ["Air", "Sea", "Road"], docs: "Invoice, packing list, shipping bill" },
      { id: "mechanical", title: "Mechanical & marine equipment", cargo: "Pumps, motors, valves, marine spares and machinery", modes: ["Air", "Sea", "Road", "Rail"], docs: "Invoice, packing list, technical details for heavy lifts" },
      { id: "steel", title: "Iron & steel", cargo: "Sections, coils, pipes, fabricated structures", modes: ["Sea", "Road", "Rail"], docs: "Invoice, packing list, weight certificate where required" },
      { id: "auto", title: "Automobile parts & accessories", cargo: "Spares, accessories and after-market parts", modes: ["Courier", "Air", "Sea", "Road"], docs: "Invoice with part numbers, packing list" },
    ],
  },
  {
    name: "Chemicals & energy",
    items: [
      { id: "chemicals", title: "Chemicals", cargo: "Industrial and speciality chemicals, non-hazardous and hazardous", modes: ["Air", "Sea", "Road"], docs: "MSDS, Non-DG or DG declaration", controlled: true },
      { id: "dg", title: "Dangerous goods", cargo: "Classified hazardous materials, by UN number and class", modes: ["Air", "Sea", "Road"], docs: "MSDS, DG declaration, approved UN packaging", controlled: true },
      { id: "petroleum", title: "Oil & petroleum products", cargo: "Lubricants, oils and petroleum-based products", modes: ["Sea", "Road", "Rail"], docs: "MSDS, carrier-specific declarations", controlled: true },
    ],
  },
  {
    name: "Consumer & trade",
    items: [
      { id: "textiles", title: "Textiles & readymade garments", cargo: "Fabric rolls, yarn, garments and fashion samples", modes: ["Courier", "Air", "Sea", "Road"], docs: "Invoice, packing list, certificate of origin if requested" },
      { id: "electronics", title: "Electronic goods", cargo: "Devices, components and accessories", modes: ["Courier", "Air", "Sea"], docs: "Invoice; battery declaration for lithium batteries", controlled: true },
      { id: "pharma", title: "Pharmaceuticals", cargo: "Finished medicines, APIs and healthcare products", modes: ["Courier", "Air", "Sea"], docs: "Invoice, licences and destination approvals as applicable", controlled: true },
    ],
  },
  {
    name: "Food & agriculture",
    items: [
      { id: "food", title: "Foodstuffs", cargo: "Packaged and processed food products", modes: ["Courier", "Air", "Sea"], docs: "Invoice, FSSAI and destination food registration as applicable" },
      { id: "agri", title: "Agricultural products & cereals", cargo: "Grains, pulses, cereals and produce", modes: ["Sea", "Road", "Rail"], docs: "Invoice, phytosanitary certificate where required" },
      { id: "spices", title: "Spices", cargo: "Whole and ground spices, bulk and retail packs", modes: ["Courier", "Air", "Sea"], docs: "Invoice, packing list, quality certificates if required" },
    ],
  },
];

const allModes: Mode[] = ["Courier", "Air", "Sea", "Road", "Rail"];

export default function IndustriesPage() {
  let n = 0;
  return (
    <>
      <section className="relative overflow-hidden bg-mist">
        <div className="chart-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <div className="wrap relative grid grid-cols-1 items-center gap-12 pt-12 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-14 lg:pb-20">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "Industries", href: "/industries" }]} />
            <h1 className="mt-8 text-[2.1rem] leading-[1.08] font-semibold sm:text-[3rem] xl:text-[3.3rem]">
              Cargo we move for <span className="text-brand">Indian industry.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              Each category has its own packaging, documents and carrier rules. Find yours below to see how it usually
              travels and what paperwork to prepare.
            </p>

            {/* Jump to a cargo group */}
            <ul className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line ring-1 ring-line">
              {groups.map((g) => (
                <li key={g.name} className="bg-white">
                  <a href={`#${g.items[0].id}`} className="group flex h-full items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-charcoal hover:text-white sm:px-5">
                    <span>
                      <span className="block font-display text-[0.98rem] leading-tight font-semibold">{g.name}</span>
                      <span className="mt-1 block text-[0.78rem] text-ink-3 group-hover:text-white/60">
                        {g.items.length} categories
                      </span>
                    </span>
                    <ArrowRight width={17} height={17} className="shrink-0 rotate-90 text-brand" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Framed warehouse visual with a cargo manifest card */}
          <div className="relative lg:col-span-6">
            <div className="relative ml-auto aspect-[5/4] w-full max-w-[600px] overflow-hidden rounded-[var(--radius-panel)] bg-mist">
              <Image
                src="/images/warehouse.webp"
                alt="Warehouse racks holding boxed and palletised industrial cargo"
                fill
                priority
                sizes="(min-width: 1024px) 600px, 92vw"
                className="object-cover object-[60%_45%] scale-[1.15]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(115deg,rgb(31_35_40/0.55)_0%,rgb(31_35_40/0.05)_45%,transparent_70%)]" aria-hidden="true" />
              <p className="absolute top-5 left-6 rounded-[4px] bg-charcoal/85 px-2.5 py-1 text-[0.66rem] font-semibold tracking-[0.18em] text-white uppercase" aria-hidden="true">
                Bay 01 · Mixed cargo
              </p>
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" aria-hidden="true" />
            </div>

            <div className="relative -mt-12 ml-4 w-[15.5rem] rounded-[8px] bg-white shadow-[0_24px_48px_-20px_rgb(31_35_40/0.5)] ring-1 ring-line sm:ml-0 lg:absolute lg:bottom-8 lg:-left-6 lg:mt-0">
              <div className="flex items-center justify-between border-b-2 border-charcoal px-4 py-2.5">
                <span className="text-[0.66rem] font-semibold tracking-[0.18em] uppercase">Cargo manifest</span>
                <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
              </div>
              <dl className="divide-y divide-line text-[0.86rem]">
                <div className="flex items-baseline justify-between px-4 py-2.5">
                  <dt className="text-ink-2">Categories</dt>
                  <dd className="font-display text-[1.1rem] font-semibold tabular-nums">{groups.reduce((t, g) => t + g.items.length, 0)}</dd>
                </div>
                <div className="flex items-baseline justify-between px-4 py-2.5">
                  <dt className="flex items-center gap-2 text-ink-2">
                    <span className="size-2.5 rotate-45 border-2 border-brand" aria-hidden="true" /> Controlled
                  </dt>
                  <dd className="font-display text-[1.1rem] font-semibold tabular-nums">
                    {groups.reduce((t, g) => t + g.items.filter((c) => c.controlled).length, 0)}
                  </dd>
                </div>
                <div className="px-4 py-2.5">
                  <dt className="text-ink-2">Modes</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1">
                    {allModes.map((m) => (
                      <span key={m} className="rounded-[4px] bg-charcoal px-1.5 py-0.5 text-[0.68rem] font-semibold text-white">
                        {m}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Index */}
          <nav aria-label="Cargo categories" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-32">
              {groups.map((g) => (
                <div key={g.name} className="mb-6">
                  <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">{g.name}</p>
                  <ul className="mt-2 space-y-1">
                    {g.items.map((c) => (
                      <li key={c.id}>
                        <a href={`#${c.id}`} className="text-[0.92rem] text-ink-2 hover:text-brand">
                          {c.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          <div className="lg:col-span-9">
            {/* Legend */}
            <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.82rem] text-ink-3">
              <span className="flex items-center gap-2">
                <span className="size-2.5 rounded-[2px] bg-charcoal" /> Usual mode
              </span>
              <span className="flex items-center gap-2">
                <span className="size-3 rotate-45 border-2 border-brand" /> Controlled cargo — check with us before booking
              </span>
            </div>

            {groups.map((g) => (
              <div key={g.name} className="mb-14 last:mb-0">
                <h2 className="border-b-2 border-charcoal pb-3 text-[0.95rem] font-semibold tracking-wide uppercase">{g.name}</h2>
                <ul>
                  {g.items.map((c) => {
                    n += 1;
                    return (
                      <li key={c.id} id={c.id} className="grid scroll-mt-32 grid-cols-1 gap-4 border-b border-line py-6 md:grid-cols-[1fr_auto] md:gap-8">
                        <div>
                          <h3 className="flex items-center gap-3 font-display text-[1.15rem] font-semibold">
                            <span className="w-6 text-[0.72rem] font-semibold text-ink-3 tabular-nums">{String(n).padStart(2, "0")}</span>
                            {c.title}
                            {c.controlled && <span className="size-3 rotate-45 border-2 border-brand" role="img" aria-label="Controlled cargo" />}
                          </h3>
                          <p className="mt-2 pl-9 text-[0.94rem] text-ink-2">{c.cargo}</p>
                          <p className="mt-2 pl-9 text-[0.84rem] text-ink-3">
                            <span className="font-semibold text-charcoal">Documents: </span>
                            {c.docs}
                          </p>
                        </div>
                        <ul className="flex gap-1 pl-9 md:pt-1 md:pl-0" aria-label="Usual modes">
                          {allModes.map((m) => {
                            const on = c.modes.includes(m);
                            return (
                              <li
                                key={m}
                                className={`inline-grid h-7 min-w-[3.4rem] place-items-center rounded-[4px] px-1.5 text-[0.7rem] font-semibold ${
                                  on ? "bg-charcoal text-white" : "bg-mist text-ink-3/60 line-through decoration-ink-3/30"
                                }`}
                              >
                                <span className="sr-only">{on ? "Usual: " : "Not usual: "}</span>
                                {m}
                              </li>
                            );
                          })}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Controlled cargo note */}
      <section className="bg-charcoal py-20 text-white lg:py-24">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-grid size-16 place-items-center" aria-hidden="true">
              <span className="grid size-11 rotate-45 place-items-center border-[3px] border-brand">
                <span className="-rotate-45 font-display text-[1.1rem] font-bold text-brand">!</span>
              </span>
            </span>
            <h2 className="mt-6 text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem]">
              Shipping chemicals or dangerous goods?
            </h2>
          </div>
          <div className="space-y-4 leading-relaxed text-white/75 lg:col-span-6 lg:col-start-7">
            <p>
              Hazardous cargo can only move when it is correctly classified, packed in approved packaging, labelled and
              declared — and when the carrier on that route accepts it. Lithium batteries, perfumes, aerosols and many
              chemicals fall under these rules.
            </p>
            <p>
              Send us the MSDS (material safety data sheet) before you book. We check the classification and tell you
              which modes are possible, what packaging is needed and which declarations to prepare.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <ButtonLink href="/request-a-quote?service=not-sure" tone="white">
                Ask about your cargo <ArrowRight width={18} height={18} />
              </ButtonLink>
              <Link href="/documents" className="inline-flex h-12 items-center gap-2 px-3 font-semibold text-white hover:text-white/80">
                MSDS &amp; DG documents <ArrowRight width={18} height={18} className="text-brand" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CorporateCta />
    </>
  );
}

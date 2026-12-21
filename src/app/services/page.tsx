import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { serviceGroups, services, type ServiceGroup } from "@/data/site";
import { pageMetadata } from "@/lib/seo/metadata";
import { CorporateCta } from "@/sections/contact/CorporateCta";

export const metadata = pageMetadata(
  "Logistics Services — Courier, Air & Sea Freight, Road, Rail & Warehousing",
  "International courier, door-to-door delivery, air freight, sea freight, airport-to-airport, import shipments, same-day delivery, road and rail freight, and warehousing from Mumbai.",
  "/services",
);

const groupInfo: Record<ServiceGroup, { slug: string; title: string; text: string; img: { src: string; w: number; h: number; alt: string } }> = {
  "International Courier": {
    slug: "courier",
    title: "International courier",
    text: "Documents and parcels from India to the world, from a single envelope to a multi-box shipment.",
    img: { src: "/images/courier-hero.webp", w: 883, h: 1048, alt: "Courier holding a parcel" },
  },
  Freight: {
    slug: "freight",
    title: "Air & sea freight",
    text: "Commercial cargo by air when time matters, and by sea when volume does.",
    img: { src: "/images/ship.webp", w: 1749, h: 859, alt: "Container ship carrying cargo" },
  },
  Domestic: {
    slug: "domestic",
    title: "Across India",
    text: "Same-day delivery, road and rail freight connecting cities, ports and warehouses.",
    img: { src: "/images/rail.webp", w: 1800, h: 826, alt: "Freight train carrying containers" },
  },
  Additional: {
    slug: "additional",
    title: "Imports & storage",
    text: "Shipments brought into India, and storage while cargo waits for its next move.",
    img: { src: "/images/warehouse.webp", w: 1500, h: 1500, alt: "Warehouse with stored cargo" },
  },
};

// Relative comparison only — no transit times or prices are promised.
const matrix: { slug: string; scope: string; size: number; speed: number; bestFor: string }[] = [
  { slug: "international-courier", scope: "International", size: 1, speed: 3, bestFor: "Documents, parcels, samples" },
  { slug: "air-freight", scope: "International", size: 2, speed: 3, bestFor: "Urgent commercial cargo" },
  { slug: "sea-freight", scope: "International", size: 3, speed: 1, bestFor: "Heavy, high-volume cargo" },
  { slug: "same-day-delivery", scope: "India", size: 1, speed: 3, bestFor: "Urgent documents & parcels" },
  { slug: "road-freight", scope: "India", size: 3, speed: 2, bestFor: "City-to-city cargo" },
  { slug: "railway-freight", scope: "India", size: 3, speed: 1, bestFor: "Long-haul heavy cargo" },
];

function Scale({ v, label }: { v: number; label: string }) {
  return (
    <span className="inline-flex items-center gap-1" role="img" aria-label={`${label}: ${v} of 3`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={`h-2 w-5 rounded-[2px] ${i <= v ? "bg-brand" : "bg-line"}`} />
      ))}
    </span>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap grid grid-cols-1 gap-12 pt-12 pb-16 lg:grid-cols-12 lg:pt-16 lg:pb-20">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
            <h1 className="mt-8 text-[2.2rem] leading-[1.08] font-semibold sm:text-[3.2rem]">
              From a single envelope to a <span className="text-brand">full container.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[1.06rem] leading-relaxed text-ink-2">
              Ten logistics services, arranged by one desk in Mumbai. Tell us about the shipment and we choose the mode
              that fits the cargo, the deadline and the budget.
            </p>
          </div>
          <nav aria-label="Service groups" className="self-end lg:col-span-4 lg:col-start-9">
            <ul className="border-t-2 border-charcoal">
              {serviceGroups.map((g) => (
                <li key={g} className="border-b border-line">
                  <a href={`#${groupInfo[g].slug}`} className="group flex items-center justify-between py-3.5">
                    <span className="font-display font-semibold">{groupInfo[g].title}</span>
                    <span className="flex items-center gap-3 text-[0.82rem] text-ink-3">
                      {services.filter((s) => s.group === g).length} services
                      <ArrowRight width={16} height={16} className="rotate-90 transition-colors group-hover:text-brand" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {serviceGroups.map((g, gi) => {
        const info = groupInfo[g];
        const list = services.filter((s) => s.group === g);
        const portrait = info.img.w / info.img.h < 1.2;
        const flip = gi % 2 === 1;
        return (
          <section
            key={g}
            id={info.slug}
            aria-labelledby={`${info.slug}-t`}
            className={`scroll-mt-28 overflow-hidden py-20 lg:py-24 ${gi % 2 === 0 ? "bg-mist" : "bg-white"}`}
          >
            <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className={`reveal lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
                {portrait ? (
                  <div className="relative mx-auto aspect-square max-w-[400px] overflow-hidden rounded-[var(--radius-panel)] bg-charcoal">
                    <div className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_22px)]" aria-hidden="true" />
                    <Image src={info.img.src} alt={info.img.alt} width={info.img.w} height={info.img.h} sizes="400px" className="absolute inset-x-0 bottom-0 mx-auto h-[95%] w-auto object-contain" />
                  </div>
                ) : (
                  <Image src={info.img.src} alt={info.img.alt} width={info.img.w} height={info.img.h} sizes="(min-width:1024px) 45vw, 100vw" className="h-auto w-full lg:scale-110" />
                )}
              </div>
              <div className={`reveal lg:col-span-6 ${flip ? "lg:order-1" : "lg:col-start-7"}`}>
                <p className="text-[0.75rem] font-semibold tracking-[0.14em] text-brand uppercase">
                  {String.fromCharCode(65 + gi)} · {g}
                </p>
                <h2 id={`${info.slug}-t`} className="mt-3 text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem]">
                  {info.title}
                </h2>
                <p className="mt-4 max-w-lg leading-relaxed text-ink-2">{info.text}</p>
                <ul className="mt-8 border-t border-charcoal/20">
                  {list.map((s) => (
                    <li key={s.slug} className="border-b border-charcoal/15">
                      <Link href={`/services/${s.slug}`} className="group -mx-3 flex items-start justify-between gap-5 rounded-[8px] px-3 py-5 transition-colors hover:bg-charcoal/[0.04]">
                        <span>
                          <span className="block font-display text-[1.15rem] font-semibold group-hover:text-brand">{s.title}</span>
                          <span className="mt-1 block text-[0.93rem] leading-relaxed text-ink-2">{s.summary}</span>
                        </span>
                        <ArrowUpRight width={20} height={20} className="mt-1 shrink-0 text-ink-3 group-hover:text-brand" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      {/* Mode comparison */}
      <section className="bg-charcoal py-20 text-white lg:py-24" aria-labelledby="cmp-title">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <h2 id="cmp-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem] lg:col-span-6">
              Not sure which mode to choose?
            </h2>
            <p className="leading-relaxed text-white/70 lg:col-span-5 lg:col-start-8 lg:self-end">
              A rough guide to how the main modes compare. Actual transit and cost depend on the route and the cargo —
              we confirm both when we quote.
            </p>
          </div>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/25 text-[0.72rem] tracking-[0.14em] text-white/55 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Service</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Scope</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Speed</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Cargo size</th>
                  <th scope="col" className="py-3 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody>
                {matrix.map((m) => {
                  const s = services.find((x) => x.slug === m.slug)!;
                  return (
                    <tr key={m.slug} className="border-b border-line-dark">
                      <th scope="row" className="py-5 pr-4 font-display text-[1.05rem] font-semibold">
                        <Link href={`/services/${m.slug}`} className="hover:text-brand">
                          {s.title}
                        </Link>
                      </th>
                      <td className="py-5 pr-4 text-[0.9rem] text-white/70">{m.scope}</td>
                      <td className="py-5 pr-4">
                        <Scale v={m.speed} label="Speed" />
                      </td>
                      <td className="py-5 pr-4">
                        <Scale v={m.size} label="Cargo size" />
                      </td>
                      <td className="py-5 text-[0.92rem] text-white/80">{m.bestFor}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-10">
            <ButtonLink href="/request-a-quote?service=not-sure" tone="white">
              Ask us to recommend a mode <ArrowRight width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </section>

      <CorporateCta />
    </>
  );
}

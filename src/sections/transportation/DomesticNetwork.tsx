import Image from "next/image";
import Link from "next/link";
import { SectionLabel } from "@/components/ui/Button";
import { ArrowRight, Check } from "@/components/ui/icons";

function MoreLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 text-[0.92rem] font-semibold ${
        light ? "text-white hover:text-white/80" : "text-brand hover:text-brand-dark"
      }`}
    >
      {children} <ArrowRight width={17} height={17} />
    </Link>
  );
}

export function DomesticNetwork() {
  return (
    <section id="domestic" aria-labelledby="domestic-title" className="bg-white pb-20 lg:pb-28">
      <div className="wrap">
        <div className="reveal grid grid-cols-1 gap-6 border-t border-line pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-28">
          <div className="lg:col-span-7">
            <SectionLabel index="03">Across India</SectionLabel>
            <h2 id="domestic-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
              Road, rail and same‑day delivery across India.
            </h2>
          </div>
          <p className="leading-relaxed text-ink-2 lg:col-span-5 lg:self-end">
            Domestic services connect factories, warehouses, airports and ports — and carry international shipments
            the last mile to their destination within India.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:grid-rows-2">
          {/* Road */}
          <article className="reveal relative flex flex-col overflow-hidden rounded-[var(--radius-panel)] bg-mist lg:col-span-7 lg:row-span-2">
            <div className="relative flex-1 px-6 pt-8 sm:px-10">
              <Image
                src="/images/road.webp"
                alt="AIRWAYS FIRST container truck"
                width={1629}
                height={779}
                sizes="(min-width: 1024px) 50vw, 90vw"
                className="mx-auto h-auto w-full max-w-[640px]"
              />
            </div>
            <div className="grid gap-4 border-t border-charcoal/10 p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-8">
              <div>
                <p className="text-[0.75rem] font-semibold tracking-[0.12em] text-brand uppercase">Road Freight</p>
                <h3 className="mt-2 font-display text-[1.35rem] font-semibold">City-to-city cargo by road</h3>
                <p className="mt-2 max-w-md text-[0.93rem] leading-relaxed text-ink-2">
                  Cargo moved by road between industrial areas, warehouses and customers across India.
                </p>
              </div>
              <MoreLink href="/services/road-freight">Road Freight</MoreLink>
            </div>
          </article>

          {/* Rail */}
          <article className="reveal grid grid-cols-1 overflow-hidden rounded-[var(--radius-panel)] bg-mist sm:grid-cols-[1fr_1.1fr] lg:col-span-5">
            <div className="order-2 p-6 sm:order-1 sm:p-7">
              <p className="text-[0.75rem] font-semibold tracking-[0.12em] text-brand uppercase">Railway Freight</p>
              <h3 className="mt-2 font-display text-[1.2rem] font-semibold">Long-haul by rail</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">
                Cost-efficient transportation for longer domestic routes.
              </p>
              <div className="mt-4">
                <MoreLink href="/services/railway-freight">Railway Freight</MoreLink>
              </div>
            </div>
            <div className="relative order-1 min-h-[180px] sm:order-2">
              <Image
                src="/images/rail.webp"
                alt="AIRWAYS FIRST container on a rail wagon"
                fill
                sizes="(min-width: 1024px) 22vw, 90vw"
                className="object-cover object-[35%_60%]"
              />
            </div>
          </article>

          {/* Same day */}
          <article className="reveal relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-panel)] bg-charcoal p-6 text-white sm:p-7 lg:col-span-5">
            <div>
              <p className="text-[0.75rem] font-semibold tracking-[0.12em] text-white/60 uppercase">Pan India</p>
              <h3 className="mt-2 font-display text-[1.6rem] leading-tight font-semibold">
                Same-Day <span className="text-brand">Delivery</span>
              </h3>
            </div>
            <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-white/75">
              Urgent documents and parcels collected and delivered within the same day, on routes where it is
              possible.
            </p>
            <div className="mt-5">
              <MoreLink href="/services/same-day-delivery" light>
                Same-Day Delivery
              </MoreLink>
            </div>
          </article>
        </div>

        {/* Warehousing */}
        <article className="reveal mt-5 grid grid-cols-1 overflow-hidden rounded-[var(--radius-panel)] border border-line lg:grid-cols-12">
          <div className="relative min-h-[260px] bg-mist lg:col-span-5">
            <Image
              src="/images/warehouse.webp"
              alt="Warehouse racking with stored cartons"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="p-6 sm:p-10 lg:col-span-7">
            <p className="text-[0.75rem] font-semibold tracking-[0.12em] text-brand uppercase">Warehousing</p>
            <h3 className="mt-2 font-display text-[1.6rem] leading-tight font-semibold">
              Storage that keeps your supply chain moving.
            </h3>
            <p className="mt-3 max-w-xl leading-relaxed text-ink-2">
              Secure space for cargo awaiting export, consolidation, customs clearance or onward delivery — so stock is
              ready when the next leg is booked.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {["Short & long-term storage", "Consolidation before dispatch", "Onward domestic delivery"].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[0.92rem] font-medium text-charcoal">
                  <Check width={18} height={18} className="mt-0.5 shrink-0 text-brand" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <MoreLink href="/services/warehousing">Explore Warehousing</MoreLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

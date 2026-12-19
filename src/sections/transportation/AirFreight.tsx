import Image from "next/image";
import { ButtonLink, SectionLabel } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";

const capabilities = [
  { title: "International air cargo", text: "Commercial consignments booked on scheduled air services from Indian airports." },
  { title: "Express air freight", text: "Priority uplift for samples, spares and shipments with a fixed deadline." },
  { title: "Airport-to-airport", text: "Terminal-to-terminal movement when you arrange pickup and final delivery." },
  { title: "Cargo documentation", text: "Air waybill, invoice, packing list and declarations prepared with you." },
];

export function AirFreight() {
  return (
    <section id="air-freight" aria-labelledby="air-title" className="overflow-hidden bg-white pt-20 lg:pt-28">
      <div className="wrap">
        <div className="reveal grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <SectionLabel index="01">Air Freight</SectionLabel>
            <h2 id="air-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.6rem]">
              Air Freight Solutions for Time-Sensitive Cargo.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="leading-relaxed text-ink-2">
              International air cargo for businesses that need efficient shipment coordination and dependable
              logistics support — from booking and documentation to arrival at the destination airport.
            </p>
            <ButtonLink href="/services/air-freight" tone="primary" className="mt-6">
              Explore Air Freight <ArrowRight width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Head-on aircraft over a horizon band */}
      <div className="relative mt-12 lg:mt-16">
        <div className="absolute inset-x-0 bottom-0 h-[52%] bg-mist" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-[52%] h-[3px] bg-brand" aria-hidden="true" />
        <div className="wrap relative">
          <Image
            src="/images/plane-front.webp"
            alt="Front view of an AIRWAYS FIRST aircraft"
            width={2145}
            height={681}
            sizes="(min-width: 1360px) 1200px, 94vw"
            className="mx-auto h-auto w-full max-w-[1120px]"
          />
        </div>
      </div>

      <div className="bg-mist pb-20 lg:pb-28">
        <div className="wrap">
          <ul className="reveal grid grid-cols-1 gap-x-8 gap-y-8 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <li key={c.title} className="border-t-2 border-charcoal pt-6">
                <p className="text-[0.75rem] font-semibold text-brand tabular-nums">0{i + 1}</p>
                <h3 className="mt-2 font-display text-[1.1rem] font-semibold text-charcoal">{c.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-2">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

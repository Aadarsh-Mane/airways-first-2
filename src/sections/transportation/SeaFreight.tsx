import Image from "next/image";
import { ButtonLink, SectionLabel } from "@/components/ui/Button";
import { ArrowRight, Check } from "@/components/ui/icons";

const points = [
  "Export cargo from Indian ports",
  "Import cargo into India",
  "Port-to-port coordination",
  "Freight forwarding & cargo handling",
  "Shipping and customs documentation",
];

export function SeaFreight() {
  return (
    <section
      id="sea-freight"
      aria-labelledby="sea-title"
      className="relative overflow-hidden border-t border-line bg-white py-20 lg:py-28"
    >
      <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="reveal relative max-lg:order-2 lg:col-span-7">
          <div className="relative -ml-5 md:-ml-8 lg:-ml-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]">
            <Image
              src="/images/ship.webp"
              alt="Container vessel with a red hull loaded with shipping containers"
              width={1749}
              height={859}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="reveal max-lg:order-1 lg:col-span-5">
          <SectionLabel index="02">Sea Freight</SectionLabel>
          <h2 id="sea-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
            Connecting Global Markets Through Sea Freight.
          </h2>
          <p className="mt-5 leading-relaxed text-ink-2">
            For heavy, bulky and high-volume consignments, ocean freight keeps costs under control. We coordinate the
            booking, paperwork and handover so your cargo moves smoothly between ports.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[0.97rem] text-charcoal">
                <Check width={18} height={18} className="mt-0.5 shrink-0 text-brand" />
                {p}
              </li>
            ))}
          </ul>
          <ButtonLink href="/services/sea-freight" tone="primary" className="mt-9">
            Explore Sea Freight <ArrowRight width={18} height={18} />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

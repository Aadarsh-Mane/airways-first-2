import Link from "next/link";
import { SectionLabel } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { industries } from "@/data/site";

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="bg-white py-20 lg:py-28">
      <div className="wrap">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionLabel>Industries &amp; Cargo</SectionLabel>
            <h2 id="industries-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
              Cargo we move for Indian industry.
            </h2>
          </div>
          <p className="leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end">
            Every category comes with its own packaging, documentation and carrier rules. We plan the shipment around
            them before it is booked.
          </p>
        </div>

        <ul className="reveal mt-12 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.title} className="group relative border-r border-b border-line p-6 transition-colors hover:bg-mist sm:p-8">
              <span className="absolute top-0 left-0 h-[3px] w-0 bg-brand transition-all duration-300 group-hover:w-full" />
              <p className="text-[0.75rem] font-semibold text-ink-3 tabular-nums">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 font-display text-[1.2rem] font-semibold text-charcoal sm:mt-10">{ind.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{ind.note}</p>
            </li>
          ))}
          <li className="border-r border-b border-line bg-brand p-6 text-white sm:p-8">
            <p className="text-[0.75rem] font-semibold text-white/70">Other cargo</p>
            <h3 className="mt-6 font-display text-[1.2rem] font-semibold sm:mt-10">
              Don&apos;t see your cargo listed?
            </h3>
            <Link
              href="#quote"
              className="mt-3 inline-flex items-center gap-2 text-[0.92rem] font-semibold hover:text-white/80"
            >
              Ask our team <ArrowRight width={17} height={17} />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

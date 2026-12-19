import { SectionLabel } from "@/components/ui/Button";
import { differentiators } from "@/data/site";

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="bg-mist py-20 lg:py-28">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="reveal lg:col-span-5">
          <SectionLabel>Why AIRWAYS FIRST</SectionLabel>
          <h2 id="why-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
            Logistics That Works Around Your Business.
          </h2>
          <blockquote className="mt-10 border-l-[3px] border-brand bg-white p-6 sm:p-8">
            <p className="font-display text-[1.25rem] leading-snug font-medium text-charcoal sm:text-[1.4rem]">
              One desk for courier, freight and domestic cargo — so you don&apos;t need a different vendor for every
              shipment.
            </p>
          </blockquote>
        </div>

        <ol className="reveal grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7">
          {differentiators.map((d, i) => (
            <li key={d.title} className="border-t border-charcoal/15 py-7">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-[1.6rem] leading-none font-semibold text-brand tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[1.08rem] font-semibold text-charcoal">{d.title}</h3>
              </div>
              <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-2">{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

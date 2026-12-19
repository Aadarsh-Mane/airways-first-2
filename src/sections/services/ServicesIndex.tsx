import Link from "next/link";
import { ButtonLink, SectionLabel } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { serviceGroups, services } from "@/data/site";

export function ServicesIndex() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white py-20 lg:py-28">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel>Services</SectionLabel>
            <h2 id="services-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
              Logistics Solutions Across Every Mile.
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-2">
              Ten services, one point of contact. Choose a service below, or tell us about the shipment and we will
              recommend the right one.
            </p>
            <ButtonLink href="#quote" tone="primary" className="mt-8">
              Request a quote <ArrowRight width={18} height={18} />
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-8">
          {serviceGroups.map((group, gi) => (
            <div key={group} className={`reveal ${gi > 0 ? "mt-12" : ""}`}>
              <div className="flex items-baseline justify-between border-b-2 border-charcoal pb-3">
                <h3 className="text-[0.95rem] font-semibold tracking-wide text-charcoal uppercase">{group}</h3>
                <span className="text-[0.75rem] font-semibold text-ink-3">
                  {String.fromCharCode(65 + gi)} / {serviceGroups.length}
                </span>
              </div>
              <ul>
                {services
                  .filter((s) => s.group === group)
                  .map((s) => {
                    const n = services.indexOf(s) + 1;
                    return (
                      <li key={s.slug} className="border-b border-line">
                        <Link
                          href={`/services/${s.slug}`}
                          className="group -mx-3 grid grid-cols-[2.25rem_1fr_auto] items-start gap-x-3 rounded-[8px] px-3 py-5 transition-colors hover:bg-mist sm:grid-cols-[3rem_15rem_1fr_auto] sm:gap-x-4"
                        >
                          <span className="pt-1 text-[0.78rem] font-semibold text-brand tabular-nums">
                            {String(n).padStart(2, "0")}
                          </span>
                          <span className="font-display text-[1.12rem] font-semibold text-charcoal">{s.title}</span>
                          <span className="col-start-2 mt-1 text-[0.92rem] leading-relaxed text-ink-2 sm:col-start-3 sm:mt-0.5">
                            {s.summary}
                          </span>
                          <ArrowUpRight
                            width={20}
                            height={20}
                            className="col-start-3 row-start-1 mt-0.5 text-ink-3 transition-colors group-hover:text-brand sm:col-start-4"
                          />
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

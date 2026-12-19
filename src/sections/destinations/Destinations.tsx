import Link from "next/link";
import { SectionLabel } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { destinations, featuredDestinations } from "@/data/site";

export function Destinations() {
  const list = featuredDestinations
    .map((code) => destinations.find((d) => d.code === code))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <section aria-labelledby="dest-title" className="bg-white py-20 lg:py-28">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="reveal lg:col-span-4">
          <SectionLabel>Popular destinations</SectionLabel>
          <h2 id="dest-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.3rem]">
            Courier from India to the countries you ship to most.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-ink-2">
            Documents, parcels and commercial shipments to the USA, UK, Canada, the Gulf, Europe and Asia Pacific —
            with guidance on the paperwork each destination requires.
          </p>
          <Link
            href="/countries"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark"
          >
            View all destinations <ArrowRight width={18} height={18} />
          </Link>
        </div>

        <ol className="reveal grid grid-cols-1 border-t border-charcoal sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
          {list.map((d, i) => (
            <li key={d.code} className="border-b border-line">
              <Link
                href={d.slug ? `/countries/${d.slug}` : "/countries"}
                className="group flex items-center gap-5 py-5 transition-colors"
              >
                <span className="w-6 text-[0.75rem] font-semibold text-ink-3 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="inline-grid h-9 w-12 shrink-0 place-items-center rounded-[6px] border border-line text-[0.8rem] font-bold tracking-wider text-charcoal transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  {d.code}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[1.05rem] font-semibold text-charcoal">
                    Courier to {d.name === "United States" ? "USA" : d.name === "United Kingdom" ? "UK" : d.name}
                  </span>
                  <span className="mt-0.5 block text-[0.84rem] text-ink-3">Documents &amp; parcels, door-to-door</span>
                </span>
                <ArrowRight
                  width={18}
                  height={18}
                  className="shrink-0 text-ink-3 transition-all group-hover:translate-x-1 group-hover:text-brand"
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

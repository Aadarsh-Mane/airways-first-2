import { ArrowUpRight, Star } from "@/components/ui/icons";
import { company } from "@/data/site";

/**
 * Review summary. Individual customer quotes should be added only once they
 * are approved by the client (see README → "Content to verify").
 */
export function Reviews() {
  const r = company.reviews;
  return (
    <section aria-labelledby="reviews-title" className="bg-white pb-20 lg:pb-28">
      <div className="wrap">
        <div className="reveal grid grid-cols-1 items-center gap-8 rounded-[var(--radius-panel)] border border-line p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-1 text-brand" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} width={22} height={22} />
              ))}
            </div>
            <p id="reviews-title" className="mt-3 font-display text-[2rem] leading-none font-semibold text-charcoal">
              Rated {r.rating}
            </p>
            <p className="mt-2 text-[0.95rem] text-ink-2">
              by {r.count} customers on {r.source}
            </p>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-line lg:pl-10">
            <p className="font-display text-[1.15rem] leading-snug font-medium text-charcoal sm:text-[1.3rem]">
              Individuals and businesses across Mumbai and Thane trust us with their documents, parcels and cargo.
            </p>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-charcoal/25 px-5 font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white"
            >
              Read reviews on {r.source} <ArrowUpRight width={18} height={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

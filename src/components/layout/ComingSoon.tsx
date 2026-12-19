import Link from "next/link";
import { ButtonLink, SectionLabel } from "@/components/ui/Button";
import { ArrowRight, Phone } from "@/components/ui/icons";
import { company } from "@/data/site";

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  planned: string[];
  children?: React.ReactNode;
};

/**
 * Placeholder for pages planned in the site architecture but not built yet.
 * Pages using it are marked noindex until their real content ships.
 */
export function ComingSoon({ eyebrow, title, intro, planned, children }: Props) {
  return (
    <section className="relative bg-mist">
      <div className="chart-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="wrap relative grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="mb-8 text-[0.85rem] text-ink-3">
            <Link href="/" className="hover:text-brand">Home</Link> <span className="mx-2">/</span>
            <span className="text-charcoal">{eyebrow}</span>
          </nav>
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1 className="mt-5 text-[2.2rem] leading-tight font-semibold sm:text-[3rem]">{title}</h1>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">{intro}</p>
          {children}
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#quote">Get a Quote <ArrowRight width={18} height={18} /></ButtonLink>
            <a href={company.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-charcoal/25 px-5 font-semibold hover:border-charcoal">
              <Phone width={18} height={18} /> {company.phoneDisplay}
            </a>
          </div>
        </div>
        <aside className="lg:col-span-5">
          <div className="rounded-[var(--radius-panel)] border border-line bg-white p-7">
            <p className="inline-flex items-center gap-2 rounded-[5px] bg-brand/10 px-2.5 py-1 text-[0.72rem] font-bold tracking-wider text-brand uppercase">
              Page in progress
            </p>
            <p className="mt-4 font-display text-lg font-semibold">This page is launching soon. It will include:</p>
            <ul className="mt-4 space-y-2.5">
              {planned.map((p) => (
                <li key={p} className="flex gap-3 text-[0.94rem] text-ink-2">
                  <span className="mt-[0.45rem] size-1.5 shrink-0 rotate-45 bg-brand" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

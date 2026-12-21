import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { articles, fmtDate } from "@/data/blog";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata(
  "Logistics Insights — International Shipping Guides",
  "Practical articles on international courier, air and sea freight, customs documents and shipping costs from India.",
  "/blog",
);

export default function BlogPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <section className="bg-white">
        <div className="wrap pt-12 pb-12 lg:pt-16">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }]} />
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b-2 border-charcoal pb-6">
            <h1 className="text-[2.1rem] leading-[1.1] font-semibold sm:text-[3rem]">Logistics insights</h1>
            <p className="max-w-md text-ink-2">Plain-language guides to shipping internationally from India, written by our logistics desk.</p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 lg:pb-28">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Link href={`/blog/${lead.slug}`} className="group relative flex min-h-[420px] flex-col overflow-hidden rounded-[var(--radius-panel)] bg-charcoal p-8 text-white lg:col-span-7 sm:p-10">
            <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_22px)]" aria-hidden="true" />
            <span className="relative text-[0.72rem] font-semibold tracking-[0.14em] text-brand uppercase">{lead.category} · Featured</span>
            <h2 className="relative mt-auto max-w-xl text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">{lead.title}</h2>
            <p className="relative mt-4 max-w-lg leading-relaxed text-white/70">{lead.description}</p>
            <span className="relative mt-8 flex items-center gap-3 text-[0.85rem] text-white/60">
              {fmtDate(lead.date)} · {lead.minutes} min read
              <ArrowRight width={18} height={18} className="ml-auto text-brand transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <ul className="border-t border-line lg:col-span-5">
            {rest.map((a) => (
              <li key={a.slug} className="border-b border-line">
                <Link href={`/blog/${a.slug}`} className="group block py-7">
                  <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-brand uppercase">{a.category}</span>
                  <span className="mt-2 flex items-start justify-between gap-4">
                    <span className="font-display text-[1.3rem] leading-snug font-semibold group-hover:text-brand">{a.title}</span>
                    <ArrowUpRight width={20} height={20} className="mt-1 shrink-0 text-ink-3 group-hover:text-brand" />
                  </span>
                  <span className="mt-2 block text-[0.93rem] leading-relaxed text-ink-2">{a.description}</span>
                  <span className="mt-4 block text-[0.8rem] text-ink-3">
                    {fmtDate(a.date)} · {a.minutes} min read
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

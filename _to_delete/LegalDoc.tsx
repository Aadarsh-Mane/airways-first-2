import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Long-form legal page with a sticky, numbered table of contents. */
export function LegalDoc({ title, path, updated, intro, sections }: { title: string; path: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap pt-12 pb-12 lg:pt-16">
          <Breadcrumbs items={[{ label: title, href: path }]} />
          <h1 className="mt-8 text-[2.1rem] leading-[1.1] font-semibold sm:text-[2.8rem]">{title}</h1>
          <p className="mt-4 text-[0.88rem] text-ink-3">Last updated {updated}</p>
        </div>
      </section>
      <section className="bg-white py-14 lg:py-20">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
          <nav aria-label="Contents" className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">Contents</p>
              <ol className="mt-3 space-y-2 text-[0.9rem]">
                {sections.map((s, i) => (
                  <li key={s.id} className="flex gap-3">
                    <span className="w-5 text-ink-3 tabular-nums">{i + 1}.</span>
                    <a href={`#${s.id}`} className="text-ink-2 hover:text-brand">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="max-w-3xl lg:col-span-8 lg:col-start-5">
            <p className="text-[1.08rem] leading-relaxed text-charcoal">{intro}</p>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="mt-12 scroll-mt-28 border-t border-line pt-8">
                <h2 className="flex gap-3 text-[1.3rem] font-semibold">
                  <span className="text-brand tabular-nums">{i + 1}.</span> {s.title}
                </h2>
                <div className="mt-4 space-y-4 leading-[1.75] text-ink-2 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

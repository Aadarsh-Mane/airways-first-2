import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Check } from "@/components/ui/icons";
import { articles, fmtDate, getArticle } from "@/data/blog";
import { company, services } from "@/data/site";
import { jsonLdScript } from "@/lib/seo/jsonld";
import { shareDefaults, siteUrl } from "@/lib/seo/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: { ...shareDefaults, type: "article", title: a.title, description: a.description, url: `/blog/${a.slug}`, publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const svc = services.find((s) => s.slug === a.related);
  const more = articles.filter((x) => x.slug !== a.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          datePublished: a.date,
          mainEntityOfPage: `${siteUrl}/blog/${a.slug}`,
          author: { "@type": "Organization", name: company.name, url: siteUrl },
          publisher: { "@type": "Organization", name: company.name, logo: { "@type": "ImageObject", url: `${siteUrl}/icon.svg` } },
        })}
      />
      <article>
        <header className="border-b border-line bg-mist">
          <div className="wrap pt-12 pb-12 lg:pt-16 lg:pb-16">
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: a.category, href: `/blog/${a.slug}` }]} />
            <p className="mt-10 text-[0.75rem] font-semibold tracking-[0.14em] text-brand uppercase">{a.category}</p>
            <h1 className="mt-4 max-w-4xl text-[2.1rem] leading-[1.1] font-semibold sm:text-[3rem]">{a.title}</h1>
            <p className="mt-6 text-[0.88rem] text-ink-3">
              <time dateTime={a.date}>{fmtDate(a.date)}</time> · {a.minutes} min read · {company.name}
            </p>
          </div>
        </header>

        <div className="wrap grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7 lg:col-start-2">
            <p className="text-[1.2rem] leading-relaxed text-charcoal">{a.intro}</p>
            {a.sections.map((s) => (
              <section key={s.h} className="mt-12">
                <h2 className="text-[1.45rem] leading-snug font-semibold">{s.h}</h2>
                {s.p.map((t) => (
                  <p key={t.slice(0, 30)} className="mt-4 text-[1.04rem] leading-[1.75] text-ink-2">
                    {t}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((li) => (
                      <li key={li} className="flex items-start gap-3 text-[1.02rem] leading-relaxed text-charcoal">
                        <Check width={18} height={18} className="mt-1 shrink-0 text-brand" /> {li}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="space-y-6 lg:sticky lg:top-32">
              {svc && (
                <div className="rounded-[var(--radius-panel)] bg-charcoal p-6 text-white">
                  <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-white/55 uppercase">Related service</p>
                  <p className="mt-3 font-display text-[1.15rem] font-semibold">{svc.title}</p>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-white/70">{svc.summary}</p>
                  <ButtonLink href={`/request-a-quote?service=${svc.slug}`} className="mt-5 w-full !h-11">
                    Get a quote
                  </ButtonLink>
                </div>
              )}
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">More articles</p>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {more.map((m) => (
                    <li key={m.slug}>
                      <Link href={`/blog/${m.slug}`} className="block py-3.5 text-[0.93rem] leading-snug font-medium hover:text-brand">
                        {m.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/resources" className="mt-4 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-brand hover:text-brand-dark">
                  Shipping help <ArrowRight width={16} height={16} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}

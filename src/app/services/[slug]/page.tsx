import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { ArrowRight, ArrowUpRight, Check, Document, Phone } from "@/components/ui/icons";
import { company, services } from "@/data/site";
import { ExpressRateCard, UrgentShipmentBand } from "@/sections/express/ExpressRate";
import { getServicePage, servicePages } from "@/data/service-pages";
import { faqListJsonLd, jsonLdScript, serviceJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { CorporateCta } from "@/sections/contact/CorporateCta";
import { QuickEnquiry } from "@/sections/services/QuickEnquiry";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const p = getServicePage(slug);
  return p ? pageMetadata(p.metaTitle, p.metaDescription, `/services/${p.slug}`) : {};
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const p = getServicePage(slug);
  const s = services.find((x) => x.slug === slug);
  if (!p || !s) notFound();
  const urgent = p.slug === "same-day-delivery";
  const wide = p.image.w / p.image.h > 1.6;
  const n = services.indexOf(s) + 1;
  const quoteHref = `/request-a-quote?service=${p.slug}`;
  const kind = p.slug === "import-shipment" ? "import" : s.group === "Domestic" || p.slug === "warehousing" ? "domestic" : "export";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(serviceJsonLd({ title: s.title, description: p.metaDescription, path: `/services/${p.slug}`, areaServed: s.group === "Domestic" ? "India" : "Worldwide" }))}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqListJsonLd(p.faqs))} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-mist">
        <div className="chart-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <div className="wrap relative grid grid-cols-1 items-center gap-10 pt-12 pb-14 lg:grid-cols-12 lg:gap-8 lg:pt-14 lg:pb-16">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: s.title, href: `/services/${p.slug}` }]} />
            <p className="mt-8 flex items-center gap-3 text-[0.75rem] font-semibold tracking-[0.14em] uppercase">
              <span className="rounded-[4px] bg-brand px-2 py-1 text-white tabular-nums">S{String(n).padStart(2, "0")}</span>
              <span className="text-ink-2">{urgent ? "Urgent shipment" : s.group}</span>
            </p>
            <h1 className="mt-5 text-[2.1rem] leading-[1.08] font-semibold sm:text-[3rem] xl:text-[3.3rem]">{p.h1}</h1>
            <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-ink-2">{p.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={quoteHref}>
                Get a quote <ArrowRight width={18} height={18} />
              </ButtonLink>
              <a href={company.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-charcoal/25 px-5 font-semibold hover:border-charcoal">
                <Phone width={18} height={18} /> {company.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Visual: vehicle on a red horizon that runs off the right edge, with a cargo tag */}
          <div className="relative lg:col-span-6">
            {wide ? (
              <div className="relative aspect-[16/9] lg:aspect-[5/4]">
                <span className="absolute top-[72%] -right-[50vw] left-[-6%] h-[3px] bg-[linear-gradient(to_right,transparent,var(--color-brand)_14%)]" aria-hidden="true" />
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.w}
                  height={p.image.h}
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={`absolute top-[72%] h-auto max-w-none ${
                    p.image.cargo
                      ? "left-[-4%] w-[108%] -translate-y-[92%] lg:left-[-3%] lg:w-[116%]"
                      : "left-0 w-[112%] -translate-y-[86%] drop-shadow-[0_24px_24px_rgb(0_0_0/0.18)] lg:w-[128%]"
                  }`}
                />
              </div>
            ) : (
              <div className="relative mx-auto aspect-[4/4.2] max-w-[440px] overflow-hidden rounded-[var(--radius-panel)] bg-charcoal">
                <div className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_22px)]" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" aria-hidden="true" />
                <Image src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} priority sizes="(min-width: 1024px) 440px, 90vw" className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto object-contain" />
              </div>
            )}

            {/* Cargo tag */}
            <div className={`absolute z-10 w-[13.5rem] rotate-[2deg] rounded-[6px] bg-white shadow-[0_18px_36px_-18px_rgb(31_35_40/0.55)] ring-1 ring-line ${wide ? "top-[76%] right-2 hidden sm:block lg:right-0" : "top-6 -right-2 sm:right-4 lg:-right-4"}`} aria-hidden="true">
              <span className="absolute top-3 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-mist ring-1 ring-line" />
              <div className="px-4 pt-7 pb-3">
                <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-ink-3 uppercase">Service</p>
                <p className="font-display text-[1rem] leading-tight font-semibold">{s.title}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-dashed border-line pt-2.5">
                  <div>
                    <p className="text-[0.58rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">Code</p>
                    <p className="text-[0.82rem] font-semibold text-brand tabular-nums">S{String(n).padStart(2, "0")}</p>
                  </div>
                  <div>
                    <p className="text-[0.58rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">Area</p>
                    <p className="text-[0.82rem] font-semibold">{s.group === "Domestic" ? "India" : "Worldwide"}</p>
                  </div>
                </div>
                <div className="mt-3 flex h-6 items-stretch gap-[2px]">
                  {Array.from({ length: 34 }, (_, i) => (
                    <span key={i} className="bg-charcoal" style={{ width: [1, 2, 1, 3, 1, 2][i % 6] }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section aria-label={`${s.title} at a glance`} className="bg-charcoal text-white">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {p.spec.map((r, i) => (
            <div key={r.label} className={`border-line-dark py-6 lg:py-7 ${i % 2 === 1 ? "border-l pl-5 sm:pl-6" : "pr-4"} ${i >= 2 ? "max-lg:border-t" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}>
              <dt className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.16em] text-white/50 uppercase">
                <span className="size-1.5 bg-brand" aria-hidden="true" /> {r.label}
              </dt>
              <dd className="mt-2 font-display text-[0.98rem] leading-snug font-medium sm:text-[1.05rem]">{r.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {urgent && <ExpressRateCard />}
      {p.slug === "airport-to-airport" && <UrgentShipmentBand />}

      {/* OVERVIEW + QUICK ENQUIRY */}
      <section className={`py-20 lg:py-24 ${urgent ? "border-t border-line bg-white" : "bg-white"}`}>
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-[1.7rem] leading-tight font-semibold sm:text-[2.1rem]">About this service</h2>
            <div className="mt-6 space-y-4 text-[1.03rem] leading-relaxed text-ink-2">
              {p.body.map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
            </div>
            <h3 className="mt-12 text-[0.78rem] font-semibold tracking-[0.14em] text-brand uppercase">Used for</h3>
            <ul className="mt-4 grid grid-cols-1 border-t border-line sm:grid-cols-2">
              {p.goodFor.map((g, i) => (
                <li key={g} className={`flex items-start gap-3 border-b border-line py-4 text-charcoal ${i % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:pl-6"}`}>
                  <Check width={18} height={18} className="mt-0.5 shrink-0 text-brand" /> {g}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-32">
              <QuickEnquiry service={p.slug} kind={kind} title={s.title} />
            </div>
          </aside>
        </div>
      </section>

      {/* INCLUDED */}
      <section className="bg-mist py-20 lg:py-24" aria-labelledby="inc-title">
        <div className="wrap">
          <h2 id="inc-title" className="max-w-xl text-[1.7rem] leading-tight font-semibold sm:text-[2.1rem]">
            What we do
          </h2>
          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {p.includes.map((c) => (
              <li key={c.title} className="border-t-2 border-charcoal pt-6">
                <h3 className="font-display text-[1.08rem] font-semibold text-charcoal">{c.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-ink-2">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="bg-white py-20 lg:py-24" aria-labelledby="docs-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="docs-title" className="text-[1.7rem] leading-tight font-semibold sm:text-[2.1rem]">
              Documents required
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink-2">
              The list can change depending on the goods and destination. We confirm it when we send the quote.
            </p>
            <Link href="/documents" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
              See all shipping documents <ArrowRight width={18} height={18} />
            </Link>
          </div>
          <ul className="rounded-[var(--radius-panel)] border border-line lg:col-span-6 lg:col-start-7">
            {p.documents.map((d) => (
              <li key={d} className="flex items-start gap-4 border-b border-line px-5 py-4 last:border-b-0 sm:px-6">
                <Document width={20} height={20} className="mt-0.5 shrink-0 text-brand" />
                <span className="text-charcoal">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-mist py-20 lg:py-24" aria-labelledby="sfaq-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 id="sfaq-title" className="text-[1.7rem] leading-tight font-semibold sm:text-[2.1rem] lg:col-span-4">
            {s.title} questions
          </h2>
          <div className="lg:col-span-8">
            <FaqList items={p.faqs} />
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="rel-title">
        <div className="wrap">
          <h2 id="rel-title" className="text-[0.78rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">
            Other services
          </h2>
          <ul className="mt-5 grid grid-cols-1 border-t-2 border-charcoal md:grid-cols-3">
            {p.related.map((r, i) => {
              const rs = services.find((x) => x.slug === r);
              if (!rs) return null;
              return (
                <li key={r} className={`border-b border-line ${i ? "md:border-l" : ""}`}>
                  <Link href={`/services/${r}`} className={`group flex h-full flex-col justify-between gap-6 py-6 md:px-6 ${i === 0 ? "md:pl-0" : ""}`}>
                    <span>
                      <span className="block font-display text-[1.15rem] font-semibold">{rs.title}</span>
                      <span className="mt-2 block text-[0.9rem] leading-relaxed text-ink-2">{rs.summary}</span>
                    </span>
                    <ArrowUpRight width={20} height={20} className="text-ink-3 transition-colors group-hover:text-brand" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CorporateCta />
    </>
  );
}

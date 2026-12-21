import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { ArrowRight, ArrowUpRight, Check, Phone } from "@/components/ui/icons";
import { countryPages, getCountryPage } from "@/data/country-pages";
import { company, origin } from "@/data/site";
import { faqListJsonLd, jsonLdScript, serviceJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return countryPages.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const c = getCountryPage(slug);
  return c ? pageMetadata(c.metaTitle, c.metaDescription, `/countries/${c.slug}`) : {};
}

const modes = [
  { t: "International courier", href: "/services/international-courier" },
  { t: "Door-to-door", href: "/services/door-to-door-courier" },
  { t: "Air freight", href: "/services/air-freight" },
  { t: "Sea freight", href: "/services/sea-freight" },
];

export default async function CountryPage({ params }: Params) {
  const { slug } = await params;
  const c = getCountryPage(slug);
  if (!c) notFound();
  const quote = `/request-a-quote?to=${c.code}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          serviceJsonLd({ title: `International courier from India to ${c.name}`, description: c.metaDescription, path: `/countries/${c.slug}`, areaServed: c.name }),
        )}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqListJsonLd(c.faqs))} />

      <section className="relative bg-mist">
        <div className="chart-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="wrap relative grid grid-cols-1 gap-12 pt-12 pb-16 lg:grid-cols-12 lg:pt-16 lg:pb-20">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "Countries", href: "/countries" }, { label: c.short, href: `/countries/${c.slug}` }]} />
            <h1 className="mt-8 text-[2.1rem] leading-[1.1] font-semibold sm:text-[3rem]">Courier from India to {c.short === "UK" || c.short === "UAE" || c.short === "USA" ? `the ${c.short}` : c.short}</h1>
            <p className="mt-5 max-w-xl text-[1.06rem] leading-relaxed text-ink-2">{c.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={quote}>
                Get a quote to {c.short} <ArrowRight width={18} height={18} />
              </ButtonLink>
              <a href={company.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-charcoal/25 px-5 font-semibold hover:border-charcoal">
                <Phone width={18} height={18} /> Call our desk
              </a>
            </div>
          </div>

          {/* Boarding-pass style route card */}
          <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
            <div className="relative overflow-hidden rounded-[12px] bg-white shadow-[0_30px_60px_-30px_rgb(31_35_40/0.45)] ring-1 ring-line">
              <div className="flex items-center justify-between bg-brand px-6 py-3 text-white">
                <span className="font-display text-[0.92rem] font-bold">AIRWAYS FIRST</span>
                <span className="text-[0.66rem] font-semibold tracking-[0.18em] uppercase">Route</span>
              </div>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 pt-6 pb-5">
                <div>
                  <p className="text-[0.66rem] font-semibold tracking-[0.16em] text-ink-3 uppercase">From</p>
                  <p className="font-display text-[2.4rem] leading-none font-semibold">IN</p>
                  <p className="mt-1 text-[0.85rem] text-ink-2">{origin.name}, India</p>
                </div>
                <svg width="72" height="24" viewBox="0 0 72 24" fill="none" aria-hidden="true" className="text-brand">
                  <path d="M2 12h60" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
                  <path d="m58 6 8 6-8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-right">
                  <p className="text-[0.66rem] font-semibold tracking-[0.16em] text-ink-3 uppercase">To</p>
                  <p className="font-display text-[2.4rem] leading-none font-semibold text-brand">{c.code}</p>
                  <p className="mt-1 text-[0.85rem] text-ink-2">{c.name}</p>
                </div>
              </div>
              <div className="relative border-t border-dashed border-line px-6 py-5">
                <span className="absolute -top-3 -left-3 size-6 rounded-full bg-mist ring-1 ring-line" aria-hidden="true" />
                <span className="absolute -top-3 -right-3 size-6 rounded-full bg-mist ring-1 ring-line" aria-hidden="true" />
                <p className="text-[0.66rem] font-semibold tracking-[0.16em] text-ink-3 uppercase">Services on this route</p>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                  {modes.map((m) => (
                    <li key={m.t}>
                      <Link href={m.href} className="flex items-center gap-2 text-[0.9rem] font-medium hover:text-brand">
                        <Check width={16} height={16} className="text-brand" /> {m.t}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage & what people send */}
      <section className="bg-white py-20 lg:py-24">
        <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2 className="text-[1.7rem] leading-tight font-semibold sm:text-[2.1rem]">Delivered across {c.short}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink-2">
              Door-to-door delivery to homes and businesses, including the cities our customers ship to most.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {c.cities.map((city) => (
                <li key={city} className="rounded-[6px] border border-line px-3 py-1.5 text-[0.9rem] text-charcoal">
                  {city}
                </li>
              ))}
              <li className="rounded-[6px] bg-mist px-3 py-1.5 text-[0.9rem] text-ink-2">and every other postcode</li>
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-[0.78rem] font-semibold tracking-[0.14em] text-brand uppercase">What customers send to {c.short}</h2>
            <ul className="mt-4 border-t-2 border-charcoal">
              {c.popular.map((p) => (
                <li key={p} className="flex items-start gap-3 border-b border-line py-4 text-charcoal">
                  <Check width={18} height={18} className="mt-0.5 shrink-0 text-brand" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Customs */}
      <section className="bg-charcoal py-20 text-white lg:py-24" aria-labelledby="customs-title">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <h2 id="customs-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem] lg:col-span-6">
              Before you ship to {c.short}
            </h2>
            <p className="leading-relaxed text-white/65 lg:col-span-5 lg:col-start-8 lg:self-end">
              General guidance on customs in {c.name}. Rules change, so we confirm the current requirements for your
              exact shipment when we quote.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line-dark md:grid-cols-3">
            {c.customs.map((x) => (
              <li key={x.title} className="bg-charcoal p-7">
                <span className="block h-[3px] w-8 bg-brand" aria-hidden="true" />
                <h3 className="mt-5 font-display text-[1.1rem] font-semibold">{x.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-white/70">{x.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-line-dark pt-10 lg:grid-cols-12">
            <h3 className="font-display text-[1.15rem] font-semibold lg:col-span-4">Check with us before sending</h3>
            <ul className="flex flex-wrap gap-2 lg:col-span-8">
              {c.checkFirst.map((x) => (
                <li key={x} className="rounded-[6px] border border-white/20 px-3 py-1.5 text-[0.88rem] text-white/85">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 lg:py-24">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 className="text-[1.7rem] leading-tight font-semibold sm:text-[2.1rem] lg:col-span-4">Courier to {c.short}: questions</h2>
          <div className="lg:col-span-8">
            <FaqList items={c.faqs} />
          </div>
        </div>
      </section>

      {/* Other guides */}
      <section className="bg-white py-14">
        <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {countryPages
              .filter((o) => o.slug !== c.slug)
              .map((o) => (
                <li key={o.slug}>
                  <Link href={`/countries/${o.slug}`} className="group inline-flex items-center gap-2 font-display text-[1.05rem] font-semibold hover:text-brand">
                    Courier to {o.short} <ArrowUpRight width={18} height={18} className="text-ink-3 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
          </ul>
          <Link href="/countries#directory" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
            All destinations <ArrowRight width={18} height={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

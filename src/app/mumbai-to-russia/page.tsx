import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { ArrowRight, Check, Phone, WhatsApp } from "@/components/ui/icons";
import { originCities } from "@/data/origin-cities";
import { russiaAudience, russiaCheckFirst, russiaCities, russiaFaqs, russiaModes, russiaRules } from "@/data/russia";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { RussiaFlag } from "@/components/ui/RussiaArt";
import { faqListJsonLd, jsonLdScript, serviceJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { RussiaScene } from "@/sections/hero/banners";
import { QuickEnquiry } from "@/sections/services/QuickEnquiry";

const PATH = "/mumbai-to-russia";
const description =
  "Courier and cargo from Mumbai to Russia for business and personal use. Documents, parcels, samples and export cargo by courier, air and sea. Pickup from Mumbai, Navi Mumbai, Thane and Pune.";

export const metadata = pageMetadata("Mumbai to Russia Courier and Cargo, Business and Personal", description, PATH);

export default function MumbaiToRussiaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(serviceJsonLd({ title: "Courier and cargo from Mumbai to Russia", description, path: PATH, areaServed: "Russia" }))}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqListJsonLd(russiaFaqs))} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand text-white">
        <RussiaScene />
        <div className="wrap relative z-20 pt-8 pb-[clamp(210px,62vw,420px)] md:flex md:min-h-[600px] md:flex-col md:pt-10 md:pb-24">
          <Breadcrumbs light items={[{ label: "Mumbai to Russia", href: PATH }]} />
          <div className="mt-7 md:my-auto md:max-w-[44%]">
            <RussiaFlag outline="light" className="mb-4 h-7 md:mb-6 md:h-10" />
            <h1 className="text-[2.3rem] leading-[1.06] font-bold sm:text-[2.9rem] lg:text-[3.7rem]">Mumbai to Russia courier and cargo</h1>
            <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed md:mt-6">
              Business cargo and personal parcels by courier, air and sea.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <ButtonLink href="#business" tone="white">
                For business
              </ButtonLink>
              <ButtonLink href="#personal" tone="outline-light">
                For personal use
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Business and personal, side by side */}
      <section className="bg-white" aria-label="Business and personal shipments to Russia">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {russiaAudience.map((a, i) => {
            const dark = i === 0;
            return (
              <article
                key={a.id}
                id={a.id}
                className={`scroll-mt-[118px] px-5 py-14 md:px-8 md:scroll-mt-[80px] lg:py-20 ${
                  dark
                    ? "bg-charcoal text-white lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]"
                    : "bg-mist lg:pr-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pl-14"
                }`}
              >
                <h2 className="text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">{a.title}</h2>
                <p className={`mt-4 max-w-md text-[1.05rem] leading-relaxed ${dark ? "text-white/75" : "text-ink-2"}`}>{a.lead}</p>

                <h3 className="mt-9 font-display text-[1.1rem] font-semibold">What you can send</h3>
                <ul className={`mt-3 border-t ${dark ? "border-white/25" : "border-charcoal/20"}`}>
                  {a.send.map((s) => (
                    <li key={s} className={`border-b py-3.5 ${dark ? "border-white/15" : "border-charcoal/10"}`}>
                      {s}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-9 font-display text-[1.1rem] font-semibold">Documents to keep ready</h3>
                <ul className="mt-4 space-y-3">
                  {a.papers.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <Check width={18} height={18} className="mt-1 shrink-0 text-brand" /> {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink href="#price">
                    {a.cta} <ArrowRight width={18} height={18} />
                  </ButtonLink>
                  <a
                    href={whatsappLink(company.whatsappNumber, a.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border px-5 font-semibold ${
                      dark ? "border-white/40 hover:border-white" : "border-charcoal/25 hover:border-charcoal"
                    }`}
                  >
                    <WhatsApp width={18} height={18} /> WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Price + route */}
      <section id="price" className="scroll-mt-[118px] bg-white py-16 md:scroll-mt-[80px] lg:py-24" aria-labelledby="price-title">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 id="price-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
              Courier, air or sea
            </h2>
            <ul className="mt-8 border-t-2 border-charcoal">
              {russiaModes.map((m) => (
                <li key={m.name} className="border-b border-line">
                  <Link href={m.href} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[10rem_1fr_auto]">
                    <span className="font-display text-[1.2rem] font-semibold group-hover:text-brand">{m.name}</span>
                    <span className="text-ink-2 max-sm:col-start-1">
                      <span className="block text-charcoal">{m.best}</span>
                      {m.how}
                    </span>
                    <ArrowRight width={20} height={20} className="text-ink-3 group-hover:text-brand max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <dl className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <dt className="font-display text-[1.1rem] font-semibold">Pickup from</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{originCities.join(", ")}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2.5 font-display text-[1.1rem] font-semibold">
                  Delivery in Russia <RussiaFlag />
                </dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{russiaCities.join(", ")} and other cities. We confirm your address before booking.</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <QuickEnquiry service="international-courier" kind="export" title="Mumbai to Russia" heading="Get a price for Mumbai to Russia" defaultCountry="Russia" />
          </div>
        </div>
      </section>

      {/* Rules */}
      <section className="bg-charcoal py-16 text-white lg:py-24" aria-labelledby="rules-title">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="rules-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
              <RussiaFlag className="mb-4 h-6" outline="light" />
              Russia customs rules
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-white/70">Rules can change. We check them again for your shipment before booking.</p>
          </div>
          <div className="lg:col-span-8">
            <dl>
              {russiaRules.map((r) => (
                <div key={r.title} className="grid grid-cols-1 gap-2 border-t border-white/25 py-7 sm:grid-cols-[15rem_1fr] sm:gap-8">
                  <dt className="font-display text-[1.12rem] leading-snug font-semibold">{r.title}</dt>
                  <dd className="leading-relaxed text-white/75">{r.text}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-4 border-t border-white/25 pt-7 font-display text-[1.12rem] font-semibold">Ask us before sending these items</h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 text-white/85 sm:grid-cols-2">
              {russiaCheckFirst.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-[0.65em] h-[2px] w-3 shrink-0 bg-brand" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-16 lg:py-24" aria-labelledby="ru-faq">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 id="ru-faq" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem] lg:col-span-4">
            Mumbai to Russia: questions
          </h2>
          <div className="lg:col-span-8">
            <FaqList items={russiaFaqs} />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3.5 font-display text-[1.3rem] font-semibold">
            <RussiaFlag className="h-5" />
            Send us your shipment details for Russia</p>
          <div className="flex flex-wrap gap-3">
            <a href={company.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-charcoal/25 px-5 font-semibold hover:border-charcoal">
              <Phone width={18} height={18} /> {company.phoneDisplay}
            </a>
            <ButtonLink href="/request-a-quote?to=RU">
              Get a quote <ArrowRight width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

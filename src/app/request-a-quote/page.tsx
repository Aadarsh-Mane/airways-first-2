import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Phone, WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";
import { COUNTRY_COUNT, findCountry } from "@/data/countries";
import { whatsappLink } from "@/lib/constants/navigation";
import { pageMetadata } from "@/lib/seo/metadata";
import { QuoteForm, type QuoteInitial } from "@/sections/quote/QuoteForm";

export const metadata = pageMetadata(
  "Request a Shipping Quote — Courier, Air & Sea Freight",
  `Get a quotation for international courier, air freight, sea freight, import and domestic shipments. ${COUNTRY_COUNT} destination countries. Reply from our Mumbai logistics desk.`,
  "/request-a-quote",
);

type Props = { searchParams: Promise<Record<string, string | undefined>> };

export default async function QuotePage({ searchParams }: Props) {
  const sp = await searchParams;
  const initial: QuoteInitial = {
    service: sp.service?.slice(0, 40),
    to: sp.to ? findCountry(sp.to)?.name : undefined,
    from: sp.from ? findCountry(sp.from)?.name : undefined,
    fromCity: sp.fromCity?.replace(/[^\p{L}\s.'-]/gu, "").slice(0, 40) || undefined,
    toCity: sp.toCity?.replace(/[^\p{L}\s.'-]/gu, "").slice(0, 40) || undefined,
    weight: sp.weight && /^\d{1,6}(\.\d{1,2})?$/.test(sp.weight) ? sp.weight : undefined,
    phone: sp.phone?.replace(/[^\d+]/g, "").slice(0, 16) || undefined,
    direction: sp.direction === "import" || sp.direction === "domestic" || sp.direction === "export" ? sp.direction : undefined,
  };

  return (
    <>
      <section className="relative border-b border-line bg-mist">
        <div className="chart-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="wrap relative grid grid-cols-1 gap-10 pt-12 pb-14 lg:grid-cols-12 lg:pt-16 lg:pb-16">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ label: "Request a Quote", href: "/request-a-quote" }]} />
            <h1 className="mt-8 text-[2.1rem] leading-[1.12] font-semibold sm:text-[2.9rem]">
              Request a detailed quotation.
            </h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              Tell us what you are sending, where, and how. We recommend the service that suits the cargo and confirm
              the price, transit time and documents before you book.
            </p>
          </div>
          <ol className="grid grid-cols-3 gap-0 self-end border-t-2 border-charcoal lg:col-span-5">
            {[
              ["Share", "Fill in the shipment details"],
              ["Review", "Our desk checks route & cargo"],
              ["Confirm", "Price, transit & documents"],
            ].map(([t, s], i) => (
              <li key={t} className={`pt-4 pr-3 ${i ? "border-l border-line pl-3 sm:pl-5" : ""}`}>
                <p className="text-[0.7rem] font-semibold text-brand tabular-nums">Step {i + 1}</p>
                <p className="mt-1 font-display text-[1rem] font-semibold">{t}</p>
                <p className="mt-1 text-[0.8rem] leading-snug text-ink-3">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist pb-20 lg:pb-28">
        <div className="wrap -mt-px pt-10">
          <QuoteForm initial={initial} />
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[1.15rem] font-semibold">
            Prefer to talk it through? <span className="font-normal text-ink-2">Our desk is open {company.hours}.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={company.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-[7px] border border-charcoal/25 px-5 font-semibold hover:border-charcoal">
              <Phone width={18} height={18} /> {company.phoneDisplay}
            </a>
            <a
              href={whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, I need a quotation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[7px] bg-charcoal px-5 font-semibold text-white hover:bg-black"
            >
              <WhatsApp width={18} height={18} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

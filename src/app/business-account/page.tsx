import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { ArrowRight, WhatsApp } from "@/components/ui/icons";
import { accountCompare, accountFaqs, accountPapers } from "@/data/business-account";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { faqListJsonLd, jsonLdScript } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { AccountForm } from "@/sections/business/AccountForm";

const PATH = "/business-account";

export const metadata = pageMetadata(
  "Open a Business Courier and Cargo Account",
  "Open a company account with AIRWAYS FIRST for regular courier, air freight, sea freight and domestic cargo. For manufacturers, exporters, importers, traders and offices.",
  PATH,
);

export default function BusinessAccountPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqListJsonLd(accountFaqs))} />

      {/* Hero: the rack runs off the right edge of the page */}
      <section className="relative overflow-hidden bg-mist">
        <div className="wrap relative z-10 pt-10 pb-8 md:pt-12 md:pb-24 lg:min-h-[540px]">
          <Breadcrumbs items={[{ label: "Business Account", href: PATH }]} />
          <div className="mt-8 md:mt-14 md:max-w-[50%]">
            <h1 className="text-[2.3rem] leading-[1.08] font-semibold sm:text-[2.8rem] lg:text-[3.5rem]">Open a business account with us</h1>
            <p className="mt-5 max-w-lg text-[1.08rem] leading-relaxed text-ink-2">
              For companies that send parcels, documents or cargo regularly. Register once, and book your shipments with us in India and abroad.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#open-account">
                Open an account <ArrowRight width={18} height={18} />
              </ButtonLink>
              <a
                href={whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, we want to open a business account.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-charcoal/25 px-5 font-semibold hover:border-charcoal"
              >
                <WhatsApp width={18} height={18} /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
        <Image
          src="/images/warehouse.webp"
          alt="Company parcels stored on warehouse racks"
          width={1500}
          height={1500}
          priority
          sizes="(min-width: 768px) 48vw, 100vw"
          className="h-[300px] w-full object-cover object-[50%_62%] md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[46%] md:object-[0%_55%]"
        />
      </section>

      {/* What changes with an account */}
      <section className="bg-white py-16 lg:py-24" aria-labelledby="change-title">
        <div className="wrap">
          <h2 id="change-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
            What changes with an account
          </h2>
          <table className="mt-10 w-full text-left max-md:block">
            <thead className="max-md:sr-only">
              <tr>
                <td className="w-[24%]" />
                <th scope="col" className="w-[36%] px-7 pb-4 font-medium text-ink-2">Without an account</th>
                <th scope="col" className="rounded-t-[var(--radius-panel)] bg-brand px-7 py-4 font-display text-[1.1rem] font-semibold text-white">With a business account</th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {accountCompare.map((r) => (
                <tr key={r.topic} className="border-t border-line align-top max-md:block max-md:py-6 md:last:border-b">
                  <th scope="row" className="font-display text-[1.1rem] font-semibold max-md:block md:py-6 md:pr-6">{r.topic}</th>
                  <td className="text-ink-2 max-md:mt-2 max-md:block md:px-7 md:py-6">
                    <span className="text-ink-3 md:hidden">Without: </span>
                    {r.without}
                  </td>
                  <td className="font-medium max-md:mt-3 max-md:block max-md:border-l-[3px] max-md:border-brand max-md:pl-3 md:bg-brand/[0.05] md:px-7 md:py-6">
                    <span className="font-normal text-ink-3 md:hidden">With an account: </span>
                    {r.with}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="open-account" className="scroll-mt-20 bg-mist py-16 lg:py-24" aria-labelledby="form-title">
        <div className="wrap">
          <h2 id="form-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
            Account opening form
          </h2>
          <p className="mt-3 mb-10 max-w-2xl leading-relaxed text-ink-2">
            Fields marked <span className="text-brand">*</span> are required. No documents to upload now.
          </p>
          <AccountForm />
        </div>
      </section>

      {/* After the form */}
      <section className="bg-charcoal py-16 text-white lg:py-24" aria-labelledby="after-title">
        <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="after-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
              After you send the form
            </h2>
            <ol className="mt-8 space-y-6">
              {["We check your details and call the contact person.", "You send us the documents on WhatsApp or email.", "We share the rates for your routes and confirm the payment terms.", "Your account is open and you can start booking."].map((t, i) => (
                <li key={t} className="grid grid-cols-[2rem_1fr] text-[1.05rem] leading-relaxed">
                  <span className="font-display font-semibold text-white/55 tabular-nums">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="text-[1.3rem] font-semibold">Documents to keep ready</h3>
            <dl className="mt-6">
              {accountPapers.map((p) => (
                <div key={p.name} className="grid grid-cols-1 gap-1 border-t border-white/20 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-semibold">{p.name}</dt>
                  <dd className="text-white/75">{p.when}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24" aria-labelledby="ba-faq">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 id="ba-faq" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem] lg:col-span-4">
            Questions about business accounts
          </h2>
          <div className="lg:col-span-8">
            <FaqList items={accountFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}

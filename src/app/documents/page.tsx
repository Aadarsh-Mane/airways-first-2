import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight, Document, WhatsApp } from "@/components/ui/icons";
import { docGroups, documents } from "@/data/documents";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata(
  "International Shipping Documents — Invoice, Packing List, KYC, MSDS",
  "The documents needed for international courier and cargo from India: commercial and proforma invoice, packing list, KYC, import booking form, MSDS, Non-DG and DG declarations.",
  "/documents",
);

export default function DocumentsPage() {
  let n = 0;
  return (
    <>
      <section className="bg-white">
        <div className="wrap grid grid-cols-1 gap-10 pt-12 pb-14 lg:grid-cols-12 lg:pt-16">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ label: "Resources", href: "/resources" }, { label: "Documents", href: "/documents" }]} />
            <h1 className="mt-8 text-[2.1rem] leading-[1.1] font-semibold sm:text-[3rem]">Shipping documents</h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              The paperwork that travels with international shipments, what each document is for, and when you need
              it. We confirm the exact set for your shipment when we quote.
            </p>
          </div>
          <nav aria-label="Document groups" className="self-end lg:col-span-4 lg:col-start-9">
            <ul className="grid grid-cols-2 gap-2">
              {docGroups.map((g) => (
                <li key={g}>
                  <a href={`#${g.replace(/\W+/g, "-").toLowerCase()}`} className="flex h-full flex-col justify-between rounded-[8px] border border-line p-3.5 text-[0.88rem] font-semibold hover:border-charcoal">
                    {g}
                    <span className="mt-2 text-[0.72rem] font-normal text-ink-3">{documents.filter((d) => d.group === g).length} documents</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="bg-white pb-20 lg:pb-28">
        <div className="wrap">
          {docGroups.map((g) => (
            <div key={g} id={g.replace(/\W+/g, "-").toLowerCase()} className="scroll-mt-28 pt-10">
              <h2 className="flex items-baseline justify-between border-b-2 border-charcoal pb-3">
                <span className="text-[0.95rem] font-semibold tracking-wide uppercase">{g}</span>
              </h2>
              <div className="hidden grid-cols-[3rem_16rem_1fr_14rem_10rem] gap-6 border-b border-line py-2.5 text-[0.68rem] font-semibold tracking-[0.14em] text-ink-3 uppercase lg:grid">
                <span>Ref.</span>
                <span>Document</span>
                <span>What it is</span>
                <span>Needed for</span>
                <span className="text-right">Template</span>
              </div>
              <ul>
                {documents
                  .filter((d) => d.group === g)
                  .map((d) => {
                    n += 1;
                    return (
                      <li key={d.id} id={d.id} className="grid scroll-mt-28 grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b border-line py-5 lg:grid-cols-[3rem_16rem_1fr_14rem_10rem] lg:items-start lg:gap-6">
                        <span className="pt-1 text-[0.72rem] font-semibold text-brand tabular-nums">D{String(n).padStart(2, "0")}</span>
                        <h3 className="flex items-start gap-2.5 font-display text-[1.05rem] font-semibold">
                          <Document width={18} height={18} className="mt-1 hidden shrink-0 text-ink-3 lg:block" />
                          {d.name}
                        </h3>
                        <p className="col-start-2 text-[0.93rem] leading-relaxed text-ink-2 lg:col-start-auto">{d.what}</p>
                        <p className="col-start-2 text-[0.85rem] text-ink-3 lg:col-start-auto lg:text-charcoal">
                          <span className="lg:hidden">Needed for: </span>
                          {d.when}
                        </p>
                        <div className="col-start-2 lg:col-start-auto lg:text-right">
                          {d.file ? (
                            <a href={d.file} download className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-brand hover:text-brand-dark">
                              Download {d.format}
                            </a>
                          ) : (
                            <a
                              href={whatsappLink(company.whatsappNumber, `Hello AIRWAYS FIRST, please send me the ${d.name} template.`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-charcoal underline decoration-line underline-offset-4 hover:text-brand hover:decoration-brand"
                            >
                              <WhatsApp width={15} height={15} /> Request template
                            </a>
                          )}
                        </div>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="wrap grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="font-display text-[1.3rem] font-semibold">Not sure which documents your shipment needs?</h2>
            <p className="mt-2 max-w-2xl text-ink-2">
              Tell us what you are sending and where. We list every document required with your quotation and check
              them before the shipment leaves.
            </p>
          </div>
          <Link href="/request-a-quote" className="inline-flex h-12 items-center gap-2 rounded-[7px] bg-brand px-6 font-semibold text-white hover:bg-brand-dark">
            Request a quote <ArrowRight width={18} height={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

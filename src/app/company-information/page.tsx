import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight } from "@/components/ui/icons";
import { company } from "@/data/site";
import { legalDocuments, legalEntity, ownershipLine } from "@/data/legal";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata(
  "Company Information — Airways International Private Limited",
  `${ownershipLine} Registered company details, CIN, GSTIN, registered office and registration certificates.`,
  "/company-information",
);

const registration: [string, string, string?][] = [
  ["Legal name", legalEntity.name],
  ["Brand", `${legalEntity.brand} (owned and operated by ${legalEntity.shortName})`],
  ["Corporate Identity Number (CIN)", legalEntity.cin, "mono"],
  ["GST Identification Number (GSTIN)", legalEntity.gstin, "mono"],
  ["Constitution", legalEntity.constitution],
  ["Incorporated", `${legalEntity.incorporated}, under the ${legalEntity.act}`],
  ["Registrar", legalEntity.registrar],
  ["GST registration", `${legalEntity.gstRegistrationType} · ${legalEntity.gstState} · effective ${legalEntity.gstEffectiveFrom}`],
];

export default function CompanyInformationPage() {
  return (
    <>
      {/* Ownership statement */}
      <section className="border-b border-line bg-mist">
        <div className="wrap pt-12 pb-14 lg:pt-16 lg:pb-20">
          <Breadcrumbs items={[{ label: "Company Information", href: "/company-information" }]} />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-brand">Company information</p>
              <h1 className="mt-4 text-[2.1rem] leading-[1.08] font-semibold sm:text-[3rem]">
                {legalEntity.brand} is a brand of <span className="text-brand">{legalEntity.name}.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-ink-2">
                All services offered under the {legalEntity.brand} name are provided by {legalEntity.name}, a private
                limited company incorporated in India. Quotations, bookings, invoices and contracts are issued by
                {" "}{legalEntity.name}.
              </p>
            </div>
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line ring-1 ring-line lg:col-span-4">
              {[
                ["CIN", legalEntity.cin],
                ["GSTIN", legalEntity.gstin],
              ].map(([k, v]) => (
                <div key={k} className="bg-white px-5 py-4">
                  <dt className="text-[0.7rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">{k}</dt>
                  <dd className="mt-1 font-mono text-[1.02rem] font-semibold tracking-wide text-charcoal">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Brand relationship */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="structure-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="structure-title" className="text-[1.6rem] leading-tight font-semibold sm:text-[2rem]">
              Ownership &amp; brand
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ol className="relative border-l-2 border-charcoal pl-8">
              <li className="relative pb-8">
                <span className="absolute top-1 -left-[41px] size-4 rounded-full border-[3px] border-white bg-charcoal ring-2 ring-charcoal" aria-hidden="true" />
                <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">Parent company · legal owner</p>
                <p className="mt-1 font-display text-[1.3rem] font-semibold">{legalEntity.name}</p>
                <p className="mt-1 text-[0.93rem] text-ink-2">CIN {legalEntity.cin} · GSTIN {legalEntity.gstin}</p>
              </li>
              <li className="relative">
                <span className="absolute top-1 -left-[41px] size-4 rounded-full border-[3px] border-white bg-brand ring-2 ring-brand" aria-hidden="true" />
                <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-brand uppercase">Brand · owned and operated</p>
                <p className="mt-1 font-display text-[1.3rem] font-semibold">{legalEntity.brand}</p>
                <p className="mt-1 text-[0.93rem] text-ink-2">
                  International courier, freight forwarding and domestic logistics services.
                </p>
              </li>
            </ol>
            <p className="mt-10 max-w-2xl leading-relaxed text-ink-2">
              The {legalEntity.brand} name, the AF monogram and logo, this website and all of its content — text,
              photographs, graphics and design — are the property of {legalEntity.name}. Apart from the limited
              non-commercial use allowed in our{" "}
              <Link href="/terms-and-conditions#copyright" className="underline underline-offset-2 hover:text-charcoal">
                terms
              </Link>
              , they may not be copied, reproduced or used without the company&apos;s prior written permission.
            </p>
          </div>
        </div>
      </section>

      {/* Registration details */}
      <section className="border-t border-line bg-white py-16 lg:py-20" aria-labelledby="reg-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="reg-title" className="text-[1.6rem] leading-tight font-semibold sm:text-[2rem]">
              Registration details
            </h2>
            <p className="mt-4 leading-relaxed text-ink-2">
              These details can be verified independently on the government portals below.
            </p>
            <ul className="mt-6 space-y-2 text-[0.92rem] font-semibold">
              <li>
                <a href={legalEntity.verify.mca} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand hover:text-brand-dark">
                  Verify CIN on mca.gov.in <ArrowRight width={16} height={16} />
                </a>
              </li>
              <li>
                <a href={legalEntity.verify.gst} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand hover:text-brand-dark">
                  Verify GSTIN on gst.gov.in <ArrowRight width={16} height={16} />
                </a>
              </li>
            </ul>
          </div>
          <dl className="border-t border-line lg:col-span-8">
            {registration.map(([k, v, style]) => (
              <div key={k} className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
                <dt className="text-[0.86rem] font-semibold text-ink-3">{k}</dt>
                <dd className={style === "mono" ? "font-mono font-semibold tracking-wide text-charcoal" : "text-charcoal"}>{v}</dd>
              </div>
            ))}
            <div className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <dt className="text-[0.86rem] font-semibold text-ink-3">Registered office</dt>
              <dd>
                <address className="text-charcoal not-italic">
                  {legalEntity.registeredOffice.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <dt className="text-[0.86rem] font-semibold text-ink-3">Contact</dt>
              <dd className="text-charcoal">
                <a href={company.phoneHref} className="hover:text-brand">{company.phoneDisplay}</a>
                {" · "}
                <a href={`mailto:${company.email}`} className="hover:text-brand">{company.email}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Certificates */}
      <section className="bg-mist py-16 lg:py-20" aria-labelledby="docs-title">
        <div className="wrap">
          <h2 id="docs-title" className="text-[1.6rem] leading-tight font-semibold sm:text-[2rem]">
            Registration certificates
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
            Copies of the certificates issued to {legalEntity.name}. Open a certificate to view or download the
            original PDF.
          </p>
          <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {legalDocuments.map((doc) => (
              <li key={doc.id} className="grid grid-cols-[7.5rem_1fr] gap-6 rounded-[var(--radius-panel)] bg-white p-5 ring-1 ring-line sm:grid-cols-[9.5rem_1fr] sm:p-6">
                <a href={doc.file} target="_blank" rel="noopener noreferrer" className="group block self-start overflow-hidden rounded-[6px] ring-1 ring-line">
                  <Image
                    src={doc.preview}
                    alt={`${doc.title} issued to ${legalEntity.name}`}
                    width={910}
                    height={1287}
                    sizes="160px"
                    className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="flex flex-col">
                  <h3 className="font-display text-[1.08rem] leading-snug font-semibold">{doc.title}</h3>
                  <p className="mt-2 text-[0.88rem] text-ink-2">{doc.issuer}</p>
                  <p className="mt-1 font-mono text-[0.85rem] text-charcoal">{doc.reference}</p>
                  <p className="mt-1 text-[0.85rem] text-ink-3">Issued {doc.issued}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-[0.9rem] font-semibold">
                    <a href={doc.file} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand hover:text-brand-dark">
                      View certificate <ArrowRight width={16} height={16} />
                    </a>
                    <a href={doc.file} download className="text-ink-2 underline underline-offset-4 hover:text-charcoal">
                      Download
                    </a>
                    <span className="text-[0.78rem] font-normal text-ink-3">{doc.sizeLabel}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[0.88rem] text-ink-3">
            See also our{" "}
            <Link href="/terms-and-conditions" className="underline underline-offset-2 hover:text-charcoal">terms &amp; conditions</Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-charcoal">privacy policy</Link>.
          </p>
        </div>
      </section>
    </>
  );
}

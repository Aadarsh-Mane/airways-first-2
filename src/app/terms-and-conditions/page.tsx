import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Check } from "@/components/ui/icons";
import { expressRate, expressTerms } from "@/data/express-rate";
import { legalEntity } from "@/data/legal";
import { company } from "@/data/site";
import { pageMetadata } from "@/lib/seo/metadata";

// Based on the terms supplied by the client (23 Dec 2026), rewritten for AIRWAYS FIRST.
// To be reviewed by the client's legal advisor before launch.
export const metadata = pageMetadata(
  "Terms & Conditions",
  "The terms for shipping with AIRWAYS FIRST and using this website: quotations, the airport-to-airport rate, customs, claims, copyright and liability.",
  "/terms-and-conditions",
);

type Clause = { id: string; title: string; short: string; body: ReactNode };
type Part = { id: string; title: string; intro: string; clauses: Clause[] };

const link = "font-semibold text-brand underline-offset-4 hover:text-brand-dark hover:underline";

const shipperDuties = [
  ["Give correct details", "State what is inside and what it is worth, accurately and completely."],
  ["Give the documents", "Provide the documents and KYC the shipment needs."],
  ["Pack it properly", "Pack the goods well enough to be handled, stacked and moved."],
  ["Do not send prohibited items", "No prohibited items, and no restricted items without the approvals and declarations they need."],
];

/** PAN India airport-to-airport rate. The figures live in src/data/express-rate.ts. */
const airportRate: [string, string][] = [
  ["Weight", expressRate.weight],
  ["Rate", expressRate.price],
  ["GST", "18% extra"],
  ["Transit time", expressRate.transit],
];

const parts: Part[] = [
  {
    id: "shipping",
    title: "Shipping with us",
    intro: "Quotations, booking, customs, payment and claims.",
    clauses: [
      {
        id: "quotes",
        title: "Quotations",
        short: "If the shipment details change, the price can change.",
        body: (
          <>
            <p>
              We price a shipment on what you tell us: destination, contents, actual and volumetric weight, dimensions
              and service level. If those details turn out to be different when the shipment is collected, or when the
              carrier measures it, we revise the price. Each quotation is valid for the period written on it.
            </p>
            <p>
              Unless we have agreed otherwise in writing, the transport products and services shown on this website are
              offered subject to our rights.
            </p>
          </>
        ),
      },
      {
        id: "airport-rate",
        title: "PAN India airport-to-airport rate",
        short: "For airport to airport service within India only.",
        body: (
          <>
            <dl className="grid grid-cols-2 overflow-hidden rounded-[8px] border-2 border-charcoal sm:grid-cols-4">
              {airportRate.map(([k, v], i) => (
                <div
                  key={k}
                  className={`px-4 py-4 ${i % 2 ? "border-l border-charcoal/20" : ""} ${i > 1 ? "border-t border-charcoal/20 sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
                >
                  <dt className="text-[0.8rem] text-ink-2">{k}</dt>
                  <dd className="mt-1 font-display text-[1.15rem] leading-snug font-semibold text-charcoal">{v}</dd>
                </div>
              ))}
            </dl>
            <p>
              This rate does not include pickup from your address or delivery from the destination airport. For any other weight or service,{" "}
              <Link href="/request-a-quote?service=airport-to-airport" className={link}>
                ask us for a quotation
              </Link>
              .
            </p>
            <ul className="list-disc space-y-2 pl-5">
              {expressTerms.map((t) => (
                <li key={t.label}>{t.text}</li>
              ))}
            </ul>
          </>
        ),
      },
      {
        id: "shipper",
        title: "What we need from you",
        short: "The sender must do these four things.",
        body: (
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {shipperDuties.map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-[3px] border-[1.5px] border-charcoal text-brand">
                  <Check width={14} height={14} strokeWidth={3} />
                </span>
                <span>
                  <span className="block font-semibold text-charcoal">{t}</span>
                  {d}
                </span>
              </li>
            ))}
          </ul>
        ),
      },
      {
        id: "prohibited",
        title: "Prohibited items",
        short: "Items not allowed by law, the carrier or the destination country.",
        body: (
          <p>
            We do not accept anything prohibited by law, by the carrier or by the destination country. Restricted items
            travel only with prior approval. Check the{" "}
            <Link href="/resources#items" className={link}>
              prohibited and restricted items list
            </Link>{" "}
            before you pack.
          </p>
        ),
      },
      {
        id: "customs",
        title: "Customs, duties and taxes",
        short: "The receiver normally pays import charges.",
        body: (
          <p>
            Duties, taxes and other charges raised by the destination country are payable by the recipient, unless we
            have agreed something different in writing. Customs may inspect, delay or hold any shipment, and we are not
            responsible for delays caused by customs or other authorities.
          </p>
        ),
      },
      {
        id: "transit",
        title: "Transit times",
        short: "Estimates, unless we have guaranteed them in writing.",
        body: (
          <p>
            The transit times we give are estimates. They are guaranteed only where a guaranteed
            service has been agreed in writing.
          </p>
        ),
      },
      {
        id: "payment",
        title: "Payment",
        short: "Pay as agreed when you book.",
        body: (
          <p>
            Charges are payable on the terms agreed at booking. If a carrier or an authority raises additional charges
            for your shipment, those are payable by you, the customer.
          </p>
        ),
      },
      {
        id: "claims",
        title: "Loss, damage and claims",
        short: "Tell us in writing, quickly, and keep your documents.",
        body: (
          <>
            <p>
              Liability for a shipment that is lost or damaged is limited by the carrier&apos;s conditions of carriage
              and by applicable law. If your goods need more cover than that, ask us about insurance before you book. It
              can be arranged for an additional charge.
            </p>
            <p>
              Send claims in writing with supporting documents, as soon as possible and within the time limit the
              carrier sets.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: "website",
    title: "Using this website",
    intro: "Copyright, use of the website and our liability.",
    clauses: [
      {
        id: "copyright",
        title: "Copyright, and what you may copy",
        short: "Non-commercial use is allowed if you do not change the content and you give credit.",
        body: (
          <>
            <p>
              The content of this website, including its text, photographs, graphics and design, belongs to{" "}
              {legalEntity.name}. You may reproduce parts of it for non-commercial purposes if you do not alter it in any
              way and you carry this notice with it:
            </p>
            <p className="border-y border-charcoal/20 py-4 font-medium text-charcoal">
              Copyright © {legalEntity.shortName} All rights reserved.
            </p>
            <p>Any other use needs our prior written permission.</p>
          </>
        ),
      },
      {
        id: "trademarks",
        title: "Our names and trademarks",
        short: "The permission above does not extend to our brand.",
        body: (
          <>
            <p>
              “{legalEntity.brand}”, the AF monogram, “{legalEntity.shortName}” and “AL” are marks of{" "}
              {legalEntity.name}. They may not be copied, downloaded, modified or distributed without our prior written
              permission.
            </p>
            <p>Any other trademark or trade name mentioned here belongs to its own owner.</p>
          </>
        ),
      },
      {
        id: "feedback",
        title: "Ideas and feedback",
        short: "You can send us feedback and we may use it.",
        body: (
          <p>
            Tell us what works and what doesn&apos;t. We can&apos;t promise a reply to every comment. When you send us
            feedback, you agree that we are free to use and act on the information in it.
          </p>
        ),
      },
      {
        id: "tools",
        title: "Tracking, quote forms and other tools",
        short: "Use them only for their purpose.",
        body: (
          <p>
            Interactive features on this website, such as shipment tracking, enquiry forms and comments, are there for
            their stated purpose. Please do not use them for anything else.
          </p>
        ),
      },
      {
        id: "accuracy",
        title: "Accuracy",
        short: "There may be mistakes on the website.",
        body: (
          <p>
            We work to keep this website correct and current. Even so, it may contain errors or typing mistakes, and
            details can change between updates. We may correct them whenever we find them. Some information reached
            through this website comes from outside our company, and we accept no obligation or responsibility for it.
          </p>
        ),
      },
      {
        id: "viruses",
        title: "Viruses",
        short: "Please protect your own device.",
        body: (
          <p>
            We take reasonable steps to keep this website free of viruses but cannot guarantee that it is. Protect your
            own device before you download anything from it.
          </p>
        ),
      },
      {
        id: "warranties",
        title: "No warranties",
        short: "The website is provided “as is”.",
        body: (
          <>
            <p>
              The services, content and information on this website are provided “as is”. To the fullest extent the law
              permits, we disclaim every warranty, whether express, implied, statutory or of any other kind. That
              includes the implied warranties of merchantability, fitness for a particular purpose and non-infringement
              of third-party rights.
            </p>
            <p>
              We, our affiliates and our licensors make no representation or warranty that the services, content or
              information provided on or through this website or our systems are accurate, complete, secure or timely.
              Nothing you obtain through them creates a warranty that these terms do not expressly state.
            </p>
          </>
        ),
      },
      {
        id: "liability",
        title: "Limit of liability",
        short: "Where the law allows a limit, ours is ₹1,000.",
        body: (
          <>
            <p>
              To the extent the law permits, we, our affiliates, our licensors and any third parties mentioned on this
              website are not liable for incidental, indirect, exemplary, punitive or consequential damages, for lost
              profits, or for damages resulting from lost data or business interruption, that arise from using, or being
              unable to use, our website, systems, services, content or information. This applies whether the claim is
              based on warranty, contract, tort, delict or any other legal theory, and whether or not we were advised
              that such damages were possible.
            </p>
            <p className="rounded-[8px] bg-charcoal px-6 py-5 text-white">
              Without limiting the paragraph above, and to the extent applicable law permits, you agree that our total
              liability for any damages (direct or otherwise) or loss will in no event exceed{" "}
              <strong className="font-semibold whitespace-nowrap">Rs. 1,000.00</strong>, whatever the form of action or
              claim, whether in contract, tort or otherwise.
            </p>
            <p>
              To the extent the law permits, the remedies these terms expressly give you are the only remedies
              available to you.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: "general",
    title: "Law and contact",
    intro: "Which law applies, and who to ask.",
    clauses: [
      {
        id: "law",
        title: "Governing law",
        short: "Indian law, Mumbai courts.",
        body: (
          <p>
            These terms are governed by the laws of India, and the courts at Mumbai have jurisdiction. Depending on your
            country, additional specific terms may apply.
          </p>
        ),
      },
      {
        id: "questions",
        title: "Questions about these terms",
        short: "Please ask before you book.",
        body: (
          <p>
            Write to{" "}
            <a href={`mailto:${company.email}?subject=${encodeURIComponent("Question about your terms")}`} className={`${link} break-all`}>
              {company.email}
            </a>{" "}
            or call{" "}
            <a href={company.phoneHref} className={`${link} whitespace-nowrap`}>
              {company.phoneDisplay}
            </a>
            . How we handle personal information is covered in our{" "}
            <Link href="/privacy-policy" className={link}>
              privacy policy
            </Link>
            .
          </p>
        ),
      },
    ],
  },
];

const numbered = parts.map((p, i) => ({
  ...p,
  start: parts.slice(0, i).reduce((n, q) => n + q.clauses.length, 0) + 1,
}));

/** Decorative barcode, as printed on a waybill. */
const bars = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 4, 1, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 1, 4, 1, 2, 1, 1, 3, 1, 2, 1];

function Box({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`px-4 py-3 sm:px-5 ${className}`}>
      <dt className="text-[0.75rem] text-ink-2">{label}</dt>
      <dd className="mt-0.5 leading-snug font-semibold text-charcoal">{children}</dd>
    </div>
  );
}

export default function TermsPage() {
  return (
    <>
      {/* Front of the waybill */}
      <section className="border-b border-line bg-mist">
        <div className="wrap grid grid-cols-1 gap-12 pt-12 pb-16 lg:grid-cols-12 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]} />
            <h1 className="mt-8 text-[2.3rem] leading-[1.08] font-semibold sm:text-[3.2rem]">Terms &amp; Conditions</h1>
            <p className="mt-6 max-w-xl text-[1.15rem] leading-relaxed text-charcoal">
              Please read these terms before you book a shipment with us.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-2">
              These terms cover quotations, shipments and the use of this website. Shipments also travel under the terms
              of the carrier, airline or shipping line that moves them. Where those conflict with ours, the
              carrier&apos;s terms apply to that part of the journey.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <dl className="grid grid-cols-2 overflow-hidden rounded-[8px] border-2 border-charcoal bg-white">
              <Box label="Issued by" className="col-span-2 border-b border-charcoal/20">
                {legalEntity.name}
                <span className="mt-1 block font-mono text-[0.8rem] font-normal tracking-wide text-ink-2">CIN {legalEntity.cin}</span>
                <span className="block font-mono text-[0.8rem] font-normal tracking-wide text-ink-2">GSTIN {legalEntity.gstin}</span>
              </Box>
              <Box label="Brand" className="border-r border-b border-charcoal/20">
                {legalEntity.brand}
              </Box>
              <Box label="Last updated" className="border-b border-charcoal/20">
                24 December 2026
              </Box>
              <Box label="“We”, “us” and “our”" className="border-r border-charcoal/20">
                {legalEntity.name}
              </Box>
              <Box label="Law and courts">India, Mumbai</Box>
              <div className="col-span-2 flex h-12 items-stretch gap-[3px] border-t-2 border-dashed border-charcoal/35 px-5 py-3" aria-hidden="true">
                {bars.map((w, i) => (
                  <span key={i} className="bg-charcoal" style={{ width: w }} />
                ))}
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Contents */}
      <nav aria-label="Contents" className="border-b border-line bg-white">
        <div className="wrap grid grid-cols-1 gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr] lg:py-14">
          {numbered.map((p) => (
            <div key={p.id}>
              <a href={`#${p.id}`} className="font-display text-[1.05rem] font-semibold hover:text-brand">
                {p.title}
              </a>
              <ol start={p.start} className="mt-3">
                {p.clauses.map((c, i) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="flex gap-3 py-1.5 text-[0.95rem] text-ink-2 hover:text-brand">
                      <span className="w-5 shrink-0 text-right text-ink-2 tabular-nums">{p.start + i}</span>
                      {c.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </nav>

      {numbered.map((p) => (
        <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`}>
          <div className="bg-brand text-white">
            <div className="wrap flex flex-col gap-1 py-6 md:flex-row md:items-baseline md:gap-8">
              <h2 id={`${p.id}-title`} className="text-[1.5rem] font-semibold sm:text-[1.8rem]">
                {p.title}
              </h2>
              <p>{p.intro}</p>
            </div>
          </div>
          <div className="wrap py-6 lg:py-10">
            {p.clauses.map((c, i) => (
              <article
                key={c.id}
                id={c.id}
                className="grid scroll-mt-24 grid-cols-1 gap-x-10 gap-y-5 border-b border-line py-10 last:border-b-0 lg:grid-cols-12"
              >
                <div className="flex gap-4 lg:col-span-5">
                  <span className="w-7 shrink-0 font-display text-[1.25rem] leading-snug font-semibold text-brand tabular-nums">{p.start + i}</span>
                  <div>
                    <h3 className="text-[1.25rem] leading-snug font-semibold">{c.title}</h3>
                    <p className="mt-2 max-w-sm leading-relaxed text-ink-2">{c.short}</p>
                  </div>
                </div>
                <div className="space-y-4 pl-11 leading-[1.75] text-charcoal max-sm:pl-0 lg:col-span-7 lg:pl-0">{c.body}</div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <p className="wrap pb-16 text-[0.88rem] text-ink-2">
        The line beside each clause is a quick summary. If a summary and its clause ever differ, the full clause applies.
      </p>
    </>
  );
}

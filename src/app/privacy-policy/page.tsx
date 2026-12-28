import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight } from "@/components/ui/icons";
import { legalEntity } from "@/data/legal";
import { company } from "@/data/site";
import { pageMetadata } from "@/lib/seo/metadata";

// Based on the policy supplied by the client (23 Dec 2026), rewritten for AIRWAYS FIRST.
// To be reviewed by the client's legal advisor before launch.
// If analytics, advertising tags or online payments are added, update "On this website" below.
export const metadata = pageMetadata(
  "Privacy Policy",
  "What personal information AIRWAYS FIRST collects, why we need it, who we share it with, and how to see, correct or delete it.",
  "/privacy-policy",
);

const manifest = [
  {
    item: "Contact details",
    what: "Name, company, address, email and phone number",
    why: "To quote, book, and keep you updated about your shipment",
  },
  {
    item: "Shipment details",
    what: "Sender and receiver names and addresses, contents, value, weight and dimensions",
    why: "To move the shipment and prepare its paperwork",
  },
  {
    item: "Payment information",
    what: "Credit or debit card details, or bank account information",
    why: "To process payments and manage your account",
  },
  {
    item: "KYC documents",
    what: "Identity proof, GST or IEC, where an international shipment requires them",
    why: "To meet customs and legal requirements",
  },
  {
    item: "Business account and investor forms",
    what: "Company name, GST number, IEC, billing and pickup address, monthly shipments, and the details you give in the investor form",
    why: "To open and manage your account, give you rates, and reply to your enquiry",
  },
  {
    item: "Messages",
    what: "What you send us by phone, WhatsApp, email or the forms on this website",
    why: "To answer you and improve our service",
  },
  {
    item: "Technical data",
    what: "Basic details such as device type and pages visited",
    why: "To keep this website working and make it better",
  },
];

const route = [
  { stop: "Our team", gets: "Employees and contractors who need the information to do their work." },
  { stop: "Service providers", gets: "Companies that process payments, support customers or run IT systems on our behalf." },
  { stop: "Carriers", gets: "The airline, shipping line, courier or transporter gets the details needed to carry the shipment." },
  { stop: "Customs", gets: "Customs authorities and brokers, in India and abroad, get the details needed to clear it." },
];

const requests: { label: string; detail: string; subject: string }[] = [
  { label: "See my information", detail: "Ask what we hold about you.", subject: "Privacy request: see my information" },
  { label: "Correct it", detail: "Fix something wrong or out of date.", subject: "Privacy request: correct my information" },
  { label: "Delete it", detail: "Ask us to erase what we hold.", subject: "Privacy request: delete my information" },
  { label: "Restrict its use", detail: "Ask us to limit how we process it.", subject: "Privacy request: restrict use of my information" },
  { label: "Transfer it", detail: "Ask us to pass it to another organisation.", subject: "Privacy request: transfer my information" },
  { label: "Withdraw consent or complain", detail: "Take back a permission, or raise a grievance.", subject: "Privacy request: consent or grievance" },
];

const mail = (subject: string) => `mailto:${company.email}?subject=${encodeURIComponent(subject)}`;
const link = "font-semibold text-brand underline-offset-4 hover:text-brand-dark hover:underline";

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t-2 border-charcoal pt-5">
      <h3 className="text-[1.15rem] font-semibold">{title}</h3>
      <div className="mt-3 space-y-3 leading-[1.75] text-ink-2">{children}</div>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-charcoal text-white">
        <div className="wrap grid grid-cols-1 gap-x-10 gap-y-8 pt-12 pb-40 lg:grid-cols-12 lg:pt-16 lg:pb-48">
          <div className="lg:col-span-7">
            <Breadcrumbs light items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
            <h1 className="mt-8 text-[2.3rem] leading-[1.08] font-semibold sm:text-[3.2rem]">Privacy Policy</h1>
            <p className="mt-6 max-w-xl text-[1.15rem] leading-relaxed">
              This page explains what personal information we collect, why we need it and who we share it with.
            </p>
          </div>
          <p className="max-w-md leading-relaxed text-white/75 lg:col-span-4 lg:col-start-9 lg:self-end">
            It applies when you visit this website, ask for a quotation or ship with {company.name}, a brand of{" "}
            {legalEntity.name} (“we”, “us”). We process personal data in line with India&apos;s Digital Personal Data
            Protection Act, 2023 and other applicable law. Last updated 28 December 2026.
          </p>
        </div>
      </section>

      {/* Manifest */}
      <section aria-labelledby="collect-title" id="collect" className="relative scroll-mt-24">
        <div className="wrap -mt-28 lg:-mt-32">
          <div className="overflow-hidden rounded-[var(--radius-panel)] border-2 border-charcoal bg-white">
            <div className="border-b-2 border-charcoal px-5 py-5 sm:px-7">
              <h2 id="collect-title" className="text-[1.35rem] font-semibold sm:text-[1.6rem]">
                What we collect, and why
              </h2>
            </div>
            <table className="w-full text-left max-md:block">
              <thead className="max-md:sr-only">
                <tr className="border-b border-charcoal/20 text-[0.85rem] text-ink-2">
                  <th scope="col" className="w-[24%] px-7 py-3 font-medium">Item</th>
                  <th scope="col" className="w-[40%] border-l border-charcoal/20 px-6 py-3 font-medium">What it includes</th>
                  <th scope="col" className="border-l border-charcoal/20 px-6 py-3 font-medium">Why we need it</th>
                </tr>
              </thead>
              <tbody className="max-md:block">
                {manifest.map((m) => (
                  <tr key={m.item} className="border-b border-charcoal/20 align-top last:border-b-0 max-md:block max-md:px-5 max-md:py-5">
                    <th scope="row" className="font-display text-[1.02rem] font-semibold max-md:block md:px-7 md:py-5">{m.item}</th>
                    <td className="leading-relaxed text-charcoal max-md:mt-1 max-md:block md:border-l md:border-charcoal/20 md:px-6 md:py-5">{m.what}</td>
                    <td className="leading-relaxed text-ink-2 max-md:mt-1 max-md:block md:border-l md:border-charcoal/20 md:px-6 md:py-5">{m.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-3xl leading-relaxed text-ink-2">
            It reaches us through this website, by phone, by email or on WhatsApp. We also use it to meet our legal and
            regulatory obligations.
          </p>
        </div>
      </section>

      {/* Route */}
      <section id="share" aria-labelledby="share-title" className="bg-white py-20 lg:py-28">
        <div className="wrap">
          <h2 id="share-title" className="max-w-2xl text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem]">
            Who we share it with
          </h2>
          <ul className="mt-12 grid grid-cols-1 lg:grid-cols-4">
            {route.map((r) => (
              <li
                key={r.stop}
                className="relative border-l-2 border-brand pb-10 pl-7 last:pb-0 lg:border-t-2 lg:border-l-0 lg:pt-8 lg:pr-8 lg:pb-0 lg:pl-0"
              >
                <span
                  className="absolute top-1 -left-[9px] size-4 rounded-full border-[3px] border-brand bg-white lg:-top-[9px] lg:left-0"
                  aria-hidden="true"
                />
                <h3 className="text-[1.1rem] font-semibold">{r.stop}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{r.gets}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 grid grid-cols-1 gap-6 rounded-[var(--radius-panel)] bg-mist p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <p className="font-display text-[1.35rem] leading-snug font-semibold lg:col-span-5">
              We do not sell or rent your personal information.
            </p>
            <p className="leading-relaxed text-ink-2 lg:col-span-7">
              We may also disclose information to regulators and law enforcement agencies, where the law requires it or
              to protect our rights and interests.
            </p>
          </div>
        </div>
      </section>

      {/* Care */}
      <section className="border-t border-line bg-white py-20 lg:py-24" aria-labelledby="care-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 id="care-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem] lg:col-span-4">
            How we protect it
          </h2>
          <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:col-span-8">
            <Note title="Keeping it safe">
              <p>
                We take reasonable physical, technical and administrative measures against unauthorised access, use and
                disclosure. Only people with a legitimate need can reach your information.
              </p>
            </Note>
            <Note title="How long we keep it">
              <p>
                For as long as we need it to provide our services and to meet legal, tax and customs record-keeping
                rules. After that, we securely delete or destroy it.
              </p>
            </Note>
            <Note title="On this website">
              <p>
                When you send a quotation, contact, business account or investor form, your details come to our team, who may follow up by phone,
                WhatsApp or email. If you choose to send them through WhatsApp or email, that provider&apos;s own privacy
                policy applies too.
              </p>
              <p>
                Our forms never ask for card or bank details. The maps on our contact page are supplied by Google, which
                may collect data when they load.
              </p>
            </Note>
            <Note title="When this policy changes">
              <p>
                We may update this page as our practices or the law change. If a change is material, we will tell
                customers through a notice on this website or by other means.
              </p>
            </Note>
          </div>
        </div>
      </section>

      {/* Requests */}
      <section id="rights" className="bg-mist py-20 lg:py-24" aria-labelledby="rights-title">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="rights-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem]">
              Your rights over your information
            </h2>
            <p className="mt-5 leading-relaxed text-ink-2">
              You have the right to see and correct the information we hold about you. You may also have the right to
              have it deleted, restricted or transferred. Some records must be kept by law, and we will tell you if that
              applies.
            </p>
            <p className="mt-5 leading-relaxed text-ink-2">
              Choose a request to open an email to us, or write to{" "}
              <a href={mail("Privacy question")} className={`${link} break-all`}>
                {company.email}
              </a>
              .
            </p>
          </div>
          <ul className="overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line lg:col-span-7 lg:col-start-6">
            {requests.map((r) => (
              <li key={r.label} className="border-b border-line last:border-b-0">
                <a
                  href={mail(r.subject)}
                  className="group flex items-center justify-between gap-6 px-6 py-5 transition-colors hover:bg-brand hover:text-white focus-visible:-outline-offset-4 sm:px-8"
                >
                  <span>
                    <span className="block font-display text-[1.08rem] font-semibold">{r.label}</span>
                    <span className="block text-[0.94rem] text-ink-2 group-hover:text-white">{r.detail}</span>
                  </span>
                  <ArrowRight width={20} height={20} className="shrink-0 text-brand transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="wrap flex flex-col gap-4 leading-relaxed text-ink-2 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <address className="max-w-2xl not-italic">
            By post: <span className="font-semibold text-charcoal">{legalEntity.name}</span>,{" "}
            {legalEntity.registeredOffice.lines.join(", ")}.
          </address>
          <Link href="/terms-and-conditions" className={`${link} shrink-0`}>
            Read our terms &amp; conditions
          </Link>
        </div>
      </section>
    </>
  );
}

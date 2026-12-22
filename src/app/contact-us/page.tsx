import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight, ArrowUpRight, Clock, Mail, Phone, Pin, WhatsApp } from "@/components/ui/icons";
import { socialProfiles } from "@/components/ui/SocialLinks";
import { company, offices } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { pageMetadata } from "@/lib/seo/metadata";
import { ContactForm } from "@/sections/contact/ContactForm";

export const metadata = pageMetadata(
  "Contact Us — Mumbai & Dombivli Offices",
  "Contact AIRWAYS FIRST in Andheri East, Mumbai and Dombivli East by phone, WhatsApp or email for international courier, freight and shipment enquiries.",
  "/contact-us",
);

const channels = [
  { k: "Call", v: company.phoneDisplay, href: company.phoneHref, Icon: Phone, note: "Quotes, bookings and urgent shipments" },
  {
    k: "WhatsApp",
    v: "Message our desk",
    href: whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, I need help with a shipment."),
    Icon: WhatsApp,
    note: "Send documents, photos and AWB numbers",
    external: true,
  },
  { k: "Email", v: company.email, href: `mailto:${company.email}`, Icon: Mail, note: "Detailed enquiries and business accounts" },
];

const embed = (o: (typeof offices)[number]) =>
  `https://www.google.com/maps?q=${encodeURIComponent(`${o.lines.join(", ")}`)}&output=embed`;

export default function ContactPage() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap grid grid-cols-1 gap-14 pt-12 pb-20 lg:grid-cols-12 lg:gap-10 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "Contact", href: "/contact-us" }]} />
            <h1 className="mt-8 text-[2.1rem] leading-[1.12] font-semibold sm:text-[2.9rem]">Talk to our logistics desk.</h1>
            <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-ink-2">
              Every call, message and email is answered by the team that books and follows your shipment — not a call
              centre.
            </p>

            <ul className="mt-10 border-t-2 border-charcoal">
              {channels.map(({ k, v, href, Icon, note, external }) => (
                <li key={k} className="border-b border-line">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid grid-cols-[2.75rem_1fr_auto] items-center gap-x-4 py-5"
                  >
                    <span className="inline-grid size-11 place-items-center rounded-[8px] bg-mist text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon width={20} height={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.72rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">{k}</span>
                      <span className="block truncate font-display text-[1.15rem] font-semibold text-charcoal">{v}</span>
                      <span className="block text-[0.84rem] text-ink-3">{note}</span>
                    </span>
                    <ArrowUpRight width={20} height={20} className="text-ink-3 transition-colors group-hover:text-brand" />
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 py-5 text-ink-2">
                <span className="inline-grid size-11 place-items-center rounded-[8px] bg-mist text-charcoal">
                  <Clock width={20} height={20} />
                </span>
                <span>
                  <span className="block text-[0.72rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">Office hours</span>
                  <span className="block font-display text-[1.05rem] font-semibold text-charcoal">{company.hours}</span>
                </span>
              </li>
            </ul>

            <div className="border-t border-line pt-6">
              <h2 className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">Follow us</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {socialProfiles.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2.5 rounded-[7px] border border-charcoal/25 px-4 text-[0.9rem] font-semibold transition-colors hover:border-brand hover:bg-brand hover:text-white"
                    >
                      <Icon width={17} height={17} /> {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-[var(--radius-panel)] bg-white p-6 shadow-[0_30px_60px_-34px_rgb(31_35_40/0.45)] ring-1 ring-line sm:p-8">
              <h2 className="font-display text-[1.3rem] font-semibold">Send us a message</h2>
              <p className="mt-2 mb-7 text-[0.92rem] text-ink-2">
                For a shipping price, the{" "}
                <Link href="/request-a-quote" className="font-semibold text-brand hover:text-brand-dark">
                  quotation form
                </Link>{" "}
                collects everything we need in one go.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="border-t border-line bg-mist py-20 lg:py-24" aria-labelledby="offices-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="offices-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.3rem]">
              Our offices
            </h2>
            <p className="text-ink-2">Walk-ins welcome for parcel drop-off and document submission.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {offices.map((o, i) => (
              <article key={o.id} className="overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line">
                <div className="relative aspect-[16/9] bg-line">
                  <iframe
                    title={`Map of the ${o.name} office`}
                    src={embed(o)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 size-full border-0 grayscale-[0.6]"
                  />
                  <span className="absolute top-4 left-4 rounded-[4px] bg-charcoal px-2.5 py-1 text-[0.68rem] font-bold tracking-[0.14em] text-white uppercase">
                    Office {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-8">
                  <div>
                    <h3 className="font-display text-[1.25rem] font-semibold">{o.name}</h3>
                    <address className="mt-3 flex gap-3 not-italic leading-relaxed text-ink-2">
                      <Pin width={18} height={18} className="mt-1 shrink-0 text-brand" />
                      <span>
                        {o.lines.map((l) => (
                          <span key={l} className="block">
                            {l}
                          </span>
                        ))}
                      </span>
                    </address>
                  </div>
                  <a
                    href={o.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-[7px] border border-charcoal/25 px-4 text-[0.9rem] font-semibold whitespace-nowrap hover:border-charcoal"
                  >
                    Get directions <ArrowUpRight width={17} height={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shortcuts */}
      <section className="bg-white py-16">
        <div className="wrap grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {[
            ["Get a price", "Full quotation form", "/request-a-quote"],
            ["Track a shipment", "Enter your AWB number", "/track-shipment"],
            ["Shipping documents", "Invoices, declarations, KYC", "/documents"],
          ].map(([t, s, href], i) => (
            <Link
              key={href}
              href={href}
              className={`group flex items-center justify-between gap-4 border-b border-line py-6 sm:px-6 ${i ? "sm:border-l" : "sm:pl-0"}`}
            >
              <span>
                <span className="block font-display text-[1.1rem] font-semibold">{t}</span>
                <span className="block text-[0.88rem] text-ink-3">{s}</span>
              </span>
              <ArrowRight width={19} height={19} className="text-ink-3 transition-all group-hover:translate-x-1 group-hover:text-brand" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

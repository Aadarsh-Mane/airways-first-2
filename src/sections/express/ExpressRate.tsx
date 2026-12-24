import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Phone, WhatsApp } from "@/components/ui/icons";
import { expressRate, expressTerms } from "@/data/express-rate";
import { legalEntity } from "@/data/legal";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";

const enquiry = whatsappLink(
  company.whatsappNumber,
  "Hello AIRWAYS FIRST, I have an urgent shipment within India.\n\nFrom city:\nTo city:\nWeight:",
);

/** Homepage band: the starting rate and a link to the full rate card. */
export function UrgentShipmentBand() {
  return (
    <section aria-labelledby="urgent-title" className="bg-white pt-14 lg:pt-20">
      <div className="wrap">
        <div className="grid grid-cols-1 overflow-hidden rounded-[var(--radius-panel)] bg-charcoal text-white lg:grid-cols-12">
          <div className="p-6 sm:p-9 lg:col-span-7 lg:p-10">
            <h2 id="urgent-title" className="text-[1.7rem] leading-tight font-semibold sm:text-[2.2rem]">
              Urgent shipment?
            </h2>
            <p className="mt-3 max-w-lg text-[1.05rem] leading-relaxed text-white/80">
              {expressRate.headline} ({expressRate.mode}).
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={enquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] bg-white px-5 font-semibold text-charcoal hover:bg-mist"
              >
                <WhatsApp width={18} height={18} /> Send details on WhatsApp
              </a>
              <a
                href={company.phoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-white/40 px-5 font-semibold hover:border-white"
              >
                <Phone width={18} height={18} /> {company.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="relative flex flex-col justify-center border-dashed border-white/50 bg-brand p-6 max-lg:border-t-2 sm:p-9 lg:col-span-5 lg:border-l-2 lg:p-10">
            <p className="text-[0.95rem] font-medium">Starting rate, {expressRate.weight}</p>
            <p className="mt-1 font-display text-[2.8rem] leading-none font-semibold tabular-nums sm:text-[3.4rem]">
              {expressRate.price}
              <span className="ml-2 text-[1.1rem] font-medium">+ GST</span>
            </p>
            <Link
              href="/services/same-day-delivery#rate"
              className="mt-6 inline-flex items-center gap-2 self-start font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white"
            >
              See rate and conditions <ArrowRight width={18} height={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Full rate card, laid out like an air waybill, with the client's conditions word for word. */
export function ExpressRateCard() {
  return (
    <section id="rate" aria-labelledby="rate-title" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="wrap">
        <h2 id="rate-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
          Urgent shipment rate
        </h2>
        <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed text-ink-2">
          {expressRate.headline} ({expressRate.mode}).
        </p>

        <div className="mt-10 overflow-hidden rounded-[var(--radius-panel)] border-2 border-charcoal lg:grid lg:grid-cols-12">
          {/* Rate */}
          <div className="relative flex flex-col overflow-hidden bg-charcoal text-white lg:col-span-5">
            <div className="p-6 sm:p-8">
              <p className="text-[0.95rem] text-white/75">Freight charges from</p>
              <p className="mt-2 font-display text-[3.2rem] leading-none font-semibold tabular-nums sm:text-[4rem]">{expressRate.price}</p>
              <p className="mt-3 text-[0.95rem] text-white/75">{expressRate.gst}</p>
              <dl className="mt-7 border-t border-white/20">
                {[
                  ["Weight", expressRate.weight],
                  ["Service Mode", expressRate.mode],
                  ["Transit Time", expressRate.transit],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-6 border-b border-white/20 py-3.5">
                    <dt className="text-[0.92rem] text-white/70">{k}</dt>
                    <dd className="text-right font-display font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/request-a-quote?service=same-day-delivery">
                  Book a shipment <ArrowRight width={18} height={18} />
                </ButtonLink>
                <a
                  href={enquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-white/40 px-5 font-semibold hover:border-white"
                >
                  <WhatsApp width={18} height={18} /> WhatsApp
                </a>
              </div>
            </div>
            <Image
              src="/images/plane-left.webp"
              alt=""
              width={2145}
              height={692}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="mt-auto -mr-[12%] mb-6 ml-auto h-auto w-[92%] max-w-none"
            />
          </div>

          {/* Conditions */}
          <div className="bg-white lg:col-span-7">
            <h3 className="border-b-2 border-charcoal px-6 py-4 text-[1.1rem] font-semibold sm:px-8">Please read before booking</h3>
            <dl>
              {expressTerms.map((t) => (
                <div key={t.label} className="grid grid-cols-1 gap-1 border-b border-line px-6 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-6 sm:px-8 sm:py-5">
                  <dt className="font-display font-semibold text-brand">{t.label}</dt>
                  <dd className="leading-relaxed text-charcoal">{t.text}</dd>
                </div>
              ))}
            </dl>
            <p className="px-6 py-5 leading-relaxed text-ink-2 sm:px-8">
              Regards
              <br />
              <span className="font-semibold text-charcoal">{legalEntity.shortName.replace(/\./g, "")}</span>
              <br />
              <a href="https://www.airwaysindia.in" target="_blank" rel="noopener noreferrer" className="text-brand hover:text-brand-dark">
                www.airwaysindia.in
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

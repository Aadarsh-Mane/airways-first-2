import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight, Clock, Mail, Phone, Search, WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata(
  "Track Your Shipment — AWB Tracking",
  "Track your AIRWAYS FIRST courier or cargo shipment with your AWB or tracking number, or ask our team for a status update on WhatsApp.",
  "/track-shipment",
);

const statuses = [
  ["Booked", "The shipment is registered and an AWB number has been issued."],
  ["Picked up", "The package has been collected from the sender."],
  ["In transit", "Moving between hubs, airports or ports on the way to the destination country."],
  ["Customs clearance", "Being processed by customs at origin or destination. Duties or documents may be requested."],
  ["Out for delivery", "With the local delivery team for handover to the recipient."],
  ["Delivered", "Handed over to the recipient, with the name of the person who signed for it."],
];

type Props = { searchParams: Promise<{ awb?: string }> };

export default async function TrackPage({ searchParams }: Props) {
  const { awb: raw } = await searchParams;
  const cleaned = raw?.trim();
  const awb = cleaned && /^[A-Za-z0-9-]{6,30}$/.test(cleaned) ? cleaned.toUpperCase() : undefined;
  const invalid = cleaned !== undefined && cleaned !== "" && !awb;

  return (
    <>
      {/* Scanner hero */}
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:repeating-linear-gradient(90deg,#fff_0_2px,transparent_2px_9px,#fff_9px_10px,transparent_10px_17px)]"
          aria-hidden="true"
        />
        <div className="wrap relative pt-10 pb-16 lg:pt-14 lg:pb-20">
          <Breadcrumbs light items={[{ label: "Track Shipment", href: "/track-shipment" }]} />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h1 className="text-[2.1rem] leading-[1.12] font-semibold sm:text-[2.9rem]">Track your shipment.</h1>
              <p className="mt-5 max-w-md leading-relaxed text-white/70">
                Enter the AWB or tracking number printed on your booking receipt.
              </p>
            </div>
            <div className="lg:col-span-7 lg:pt-2">
              <form action="/track-shipment" method="get" role="search" aria-label="Track a shipment">
                <label htmlFor="awb" className="text-[0.72rem] font-semibold tracking-[0.16em] text-white/60 uppercase">
                  AWB / tracking number
                </label>
                <div className="group relative mt-3 flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    {/* scanner frame corners */}
                    {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "right-0 bottom-0 border-r-2 border-b-2"].map(
                      (c) => (
                        <span key={c} className={`pointer-events-none absolute size-4 border-brand ${c}`} aria-hidden="true" />
                      ),
                    )}
                    <input
                      id="awb"
                      name="awb"
                      defaultValue={cleaned ?? ""}
                      required
                      pattern="[A-Za-z0-9\-]{6,30}"
                      title="6–30 letters, digits or hyphens"
                      autoComplete="off"
                      spellCheck={false}
                      placeholder="e.g. 1234567890"
                      aria-invalid={invalid || undefined}
                      aria-describedby={invalid ? "awb-err" : undefined}
                      className="h-16 w-full bg-white/[0.04] px-5 font-display text-[1.35rem] font-semibold tracking-[0.12em] text-white uppercase placeholder:font-sans placeholder:text-[1rem] placeholder:font-normal placeholder:tracking-normal placeholder:text-white/35 placeholder:normal-case focus:bg-white/[0.07] focus:outline-none"
                    />
                    <span
                      className="pointer-events-none absolute inset-x-3 top-1/2 h-px bg-brand opacity-0 shadow-[0_0_12px_2px_rgb(227_27_35/0.6)] transition-opacity group-focus-within:opacity-70"
                      aria-hidden="true"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-16 items-center justify-center gap-2 rounded-[7px] bg-brand px-8 font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    <Search width={19} height={19} /> Track
                  </button>
                </div>
                {invalid && (
                  <p id="awb-err" className="mt-3 text-[0.88rem] text-[#ff8a8f]">
                    “{cleaned}” doesn&apos;t look like an AWB number. Use 6–30 letters or digits, without spaces.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Result */}
      {awb && (
        <section className="border-b border-line bg-mist py-12 lg:py-16" aria-labelledby="result-title" aria-live="polite">
          <div className="wrap">
            <div className="grid grid-cols-1 overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line lg:grid-cols-12">
              <div className="border-b border-line p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
                <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">AWB number</p>
                <p id="result-title" className="mt-2 font-display text-[1.9rem] font-semibold tracking-[0.06em] break-all">
                  {awb}
                </p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-[5px] bg-mist px-3 py-1.5 text-[0.8rem] font-semibold text-charcoal">
                  <Clock width={15} height={15} className="text-brand" /> Status available on request
                </p>
              </div>
              <div className="p-6 sm:p-8 lg:col-span-7">
                <h2 className="font-display text-[1.2rem] font-semibold">Get the latest status from our desk</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-ink-2">
                  Online tracking is being connected to our carrier systems. Until then, send us this AWB number and a
                  team member will reply with the current status and the next scan — no need to retype anything.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappLink(company.whatsappNumber, `Hello AIRWAYS FIRST, please share the status of AWB ${awb}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-[7px] bg-brand px-5 font-semibold text-white hover:bg-brand-dark"
                  >
                    <WhatsApp width={18} height={18} /> Ask on WhatsApp
                  </a>
                  <a
                    href={`mailto:${company.email}?subject=${encodeURIComponent(`Status of AWB ${awb}`)}&body=${encodeURIComponent(`Hello AIRWAYS FIRST,\n\nPlease share the current status of AWB ${awb}.\n\nThank you.`)}`}
                    className="inline-flex h-12 items-center gap-2 rounded-[7px] border border-charcoal/25 px-5 font-semibold hover:border-charcoal"
                  >
                    <Mail width={18} height={18} /> Email
                  </a>
                  <a href={company.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-[7px] px-3 font-semibold hover:text-brand">
                    <Phone width={18} height={18} /> Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Where to find the AWB */}
      <section className="bg-white py-20 lg:py-24" aria-labelledby="find-title">
        <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="find-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.2rem]">
              Where to find your AWB number.
            </h2>
            <p className="mt-5 leading-relaxed text-ink-2">
              AWB stands for air waybill — the transport document issued for every shipment. Its number is printed
              above the barcode on the booking receipt we give you at pickup, and in the confirmation we send on
              WhatsApp or email.
            </p>
            <p className="mt-4 leading-relaxed text-ink-2">
              Sea freight shipments are tracked with the bill of lading (B/L) or container number instead. Share
              either with our team for an update.
            </p>
          </div>

          {/* Illustrated receipt */}
          <figure className="lg:col-span-6 lg:col-start-7" aria-label="Example booking receipt with the AWB number highlighted">
            <div className="relative mx-auto max-w-[520px] rotate-[-1.5deg] rounded-[6px] bg-white shadow-[0_30px_60px_-30px_rgb(31_35_40/0.45)] ring-1 ring-line">
              <div className="flex items-center justify-between border-b-2 border-charcoal px-5 py-3">
                <span className="font-display text-[0.95rem] font-bold text-brand">AIRWAYS FIRST</span>
                <span className="text-[0.62rem] font-semibold tracking-[0.18em] text-ink-3 uppercase">Booking receipt</span>
              </div>
              <div className="grid grid-cols-2 text-[0.7rem]">
                {[
                  ["Shipper", "R. Sharma, Mumbai"],
                  ["Consignee", "A. Sharma, Toronto"],
                  ["Service", "International Courier"],
                  ["Pieces / Weight", "1 / 4.0 kg"],
                ].map(([k, v], i) => (
                  <div key={k} className={`border-b border-line px-5 py-2.5 ${i % 2 === 0 ? "border-r" : ""}`}>
                    <p className="font-semibold tracking-[0.12em] text-ink-3 uppercase">{k}</p>
                    <p className="mt-0.5 text-[0.8rem] text-ink-2">{v}</p>
                  </div>
                ))}
              </div>
              <div className="relative m-4 rounded-[4px] p-3 ring-2 ring-brand">
                <span className="absolute -top-3 right-3 rounded-[4px] bg-brand px-2 py-0.5 text-[0.65rem] font-bold tracking-wider text-white uppercase">
                  Your AWB number
                </span>
                <p className="font-display text-[1.35rem] font-semibold tracking-[0.2em] text-charcoal">1234 5678 90</p>
                <div className="mt-2 flex h-12 items-stretch gap-[2px]" aria-hidden="true">
                  {Array.from({ length: 60 }, (_, i) => (
                    <span key={i} className="bg-charcoal" style={{ width: [1, 3, 1, 2, 1, 1, 4, 2][i % 8] }} />
                  ))}
                </div>
              </div>
              <p className="px-5 pb-4 text-[0.62rem] text-ink-3">Sample for illustration only.</p>
            </div>
          </figure>
        </div>
      </section>

      {/* Status glossary */}
      <section className="border-t border-line bg-mist py-20 lg:py-24" aria-labelledby="status-title">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="status-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.2rem]">
              What each tracking status means.
            </h2>
            <p className="mt-5 leading-relaxed text-ink-2">
              The exact wording varies by carrier, but international shipments move through the same stages.
            </p>
          </div>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-line" aria-hidden="true" />
            {statuses.map(([t, s], i) => (
              <li key={t} className="relative flex gap-6 pb-8 last:pb-0">
                <span
                  className={`relative z-10 mt-1.5 size-4 shrink-0 rounded-full border-[3px] ${
                    i === statuses.length - 1 ? "border-brand bg-brand" : "border-charcoal bg-mist"
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-[1.05rem] font-semibold">{t}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-2">{s}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="wrap grid grid-cols-1 gap-6 rounded-[var(--radius-panel)] border border-line p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="font-display text-[1.2rem] font-semibold">Shipment held up or showing an exception?</h2>
            <p className="mt-2 max-w-2xl text-ink-2">
              Customs queries, address issues and duty payments are resolved faster with a person on the line. Call us
              with the AWB number ready — we are available {company.hours}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={company.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-[7px] bg-charcoal px-5 font-semibold text-white hover:bg-black">
              <Phone width={18} height={18} /> {company.phoneDisplay}
            </a>
            <Link href="/contact-us" className="inline-flex h-12 items-center gap-2 rounded-[7px] border border-charcoal/25 px-5 font-semibold hover:border-charcoal">
              Contact options <ArrowRight width={18} height={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

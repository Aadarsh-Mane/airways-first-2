import Image from "next/image";
import Link from "next/link";
import { ButtonLink, SectionLabel } from "@/components/ui/Button";
import { ArrowRight, Search } from "@/components/ui/icons";
import { ShipmentConsole } from "@/sections/quick-quote/ShipmentConsole";
import { SplitFlap } from "@/sections/hero/SplitFlap";

// Fixed barcode pattern for the AWB tag (decorative)
const bars = [3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 3, 1, 4, 1, 2, 1];

// Departures-board words. The first is the resting state; the rest are destinations listed on the site.
const boardWords = ["THE WORLD", "USA", "UK", "CANADA", "UAE", "AUSTRALIA", "SINGAPORE", "GERMANY", "KENYA"];

const modes = ["International Courier", "Air Freight", "Sea Freight", "Road & Rail", "Import Shipments", "Warehousing"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-mist">
      <div
        className="chart-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
        aria-hidden="true"
      />

      <div className="wrap relative grid grid-cols-1 gap-10 pt-12 pb-40 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pt-16 lg:pb-48">
        <div className="relative z-10 lg:col-span-6 xl:col-span-6">
          <SectionLabel>International Courier &amp; Freight Forwarding</SectionLabel>
          <h1
            id="hero-title"
            className="mt-6 text-[2.5rem] leading-[1.06] font-semibold text-charcoal sm:text-[3.2rem] lg:text-[3.6rem] xl:text-[4.1rem]"
          >
            Connecting Businesses to<span className="sr-only"> the World.</span>
            <span className="mt-[0.18em] flex items-end gap-[0.12em]">
              <SplitFlap words={boardWords} />
              <span className="text-brand" aria-hidden="true">.</span>
            </span>
          </h1>
          <p className="mt-3 flex items-center gap-2 text-[0.78rem] font-medium text-ink-3" aria-hidden="true">
            <span className="font-semibold tracking-[0.14em] text-charcoal uppercase">BOM</span>
            <ArrowRight width={14} height={14} className="text-brand" />
            Shipping from Mumbai to destinations worldwide
          </p>
          <p className="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-ink-2 sm:text-[1.1rem]">
            From international courier and air freight to ocean cargo and domestic transportation, AIRWAYS FIRST
            provides logistics solutions designed around your shipping requirements.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#quote" tone="primary" className="px-6">
              Get a Quote <ArrowRight width={18} height={18} />
            </ButtonLink>
            <ButtonLink href="/track-shipment" tone="outline" className="px-6">
              <Search width={18} height={18} /> Track Shipment
            </ButtonLink>
          </div>
        </div>

        {/* Courier steps out of a red brand frame — head and parcel break the top edge */}
        <div className="relative lg:col-span-6 lg:pl-6 xl:pl-10">
          <div className="relative mx-auto max-w-[560px] pt-[30%] sm:pt-[26%]">
            {/* The frame */}
            <div className="relative aspect-[5/4] overflow-hidden rounded-[var(--radius-panel)] bg-brand">
              <Image
                src="/images/world-dots.svg"
                alt=""
                width={1000}
                height={440}
                aria-hidden="true"
                className="absolute top-[8%] -left-[12%] w-[125%] max-w-none opacity-25 [filter:brightness(0)_invert(1)]"
              />
              <div className="absolute inset-x-0 bottom-0 h-[26%] bg-brand-dark" aria-hidden="true" />
              <Postmark className="absolute top-[30%] left-[5%] w-[44%] max-w-[230px] -rotate-12 text-white/70" />
            </div>

            {/* Courier — anchored to the frame's bottom edge, taller than the frame */}
            <Image
              src="/images/courier-hero.webp"
              alt="AIRWAYS FIRST courier carrying a branded parcel"
              width={883}
              height={1048}
              priority
              sizes="(min-width: 1024px) 460px, 84vw"
              className="pointer-events-none absolute right-[1%] bottom-0 w-[84%] drop-shadow-[0_24px_24px_rgb(31_35_40/0.22)] sm:w-[80%]"
            />

            {/* Air waybill tag, pinned over the frame's lower-left corner */}
            <Link
              href="/track-shipment"
              className="group absolute -bottom-8 -left-2 z-10 w-[min(15.5rem,50%)] sm:w-[min(15.5rem,62%)] rounded-[8px] border border-line bg-white p-4 shadow-[0_18px_40px_-12px_rgb(31_35_40/0.35)] transition-colors hover:border-brand sm:-left-6 sm:p-5"
            >
              <span className="flex items-center justify-between">
                <span className="text-[0.68rem] font-semibold tracking-[0.16em] text-ink-3 uppercase">Air Waybill</span>
                <span className="text-[0.68rem] font-semibold tracking-[0.16em] text-brand uppercase">AWB</span>
              </span>
              <span className="mt-3 flex h-7 items-stretch gap-[3px] overflow-hidden sm:h-9" aria-hidden="true">
                {bars.map((w, i) => (
                  <span key={i} className="bg-charcoal" style={{ width: w }} />
                ))}
              </span>
              <span className="mt-3 hidden text-[0.86rem] leading-snug font-medium text-charcoal sm:block">
                Track any shipment with its AWB number.
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-brand group-hover:text-brand-dark">
                Track now <ArrowRight width={15} height={15} />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Shipment console overlaps the hero edge */}
      <div className="relative z-20 -mt-24 bg-[linear-gradient(to_bottom,transparent_58%,#fff_58%)] lg:-mt-32">
        <div className="wrap">
          <ShipmentConsole />
        </div>
      </div>

      {/* Capability strip */}
      <div className="bg-white pt-10 pb-2">
        <div className="wrap">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 border-b border-line pb-8 text-[0.9rem] font-medium text-ink-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between">
            {modes.map((m) => (
              <li key={m} className="flex items-center gap-2.5">
                <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Franking postmark: circular cancellation with wavy lines, drawn in currentColor. */
function Postmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 120" className={className} aria-hidden="true" fill="none" stroke="currentColor">
      <defs>
        <path id="pm-ring" d="M60 60 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
      </defs>
      <circle cx="60" cy="60" r="54" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="31" strokeWidth="1.5" />
      <text fill="currentColor" stroke="none" fontSize="10.5" fontWeight="600" letterSpacing="2.2" fontFamily="Inter, sans-serif">
        <textPath href="#pm-ring">AIRWAYS FIRST · MUMBAI · INDIA ·</textPath>
      </text>
      <text x="60" y="66" textAnchor="middle" fill="currentColor" stroke="none" fontSize="17" fontWeight="700" fontFamily="Poppins, sans-serif">
        AF
      </text>
      {[34, 48, 62, 76, 90].map((y) => (
        <path key={y} d={`M122 ${y} q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0`} strokeWidth="2" />
      ))}
    </svg>
  );
}

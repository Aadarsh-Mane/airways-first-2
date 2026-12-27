"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { MoscowSkyline, MumbaiSkyline, RussiaFlag } from "@/components/ui/RussiaArt";
import { expressRate } from "@/data/express-rate";
import { FlapWord } from "@/sections/hero/SplitFlap";

/*
 * Hero banners, in the order the client asked for (28 Dec 2026):
 * 1 courier service, 2 PAN India airport to airport same day, 3 air & sea freight, 4 Mumbai to Russia.
 *
 * Nothing is baked into a picture: text is real text, backgrounds are vectors and the
 * photographs are separate high-resolution cut-outs, so every screen gets a sharp banner.
 */

const frame =
  "relative isolate h-[clamp(590px,calc(100svh-238px),700px)] overflow-hidden md:h-[clamp(540px,calc(100svh-250px),680px)]";
const copy = "wrap relative z-20 flex h-full flex-col pt-7 md:justify-center md:pt-0 md:pb-4";
const heading = "text-[2rem] leading-[1.08] font-bold sm:text-[2.7rem] md:text-[2.25rem] lg:text-[3.1rem] xl:text-[3.7rem]";
const lead = "mt-3 text-[1rem] leading-relaxed md:mt-5 md:text-[1.08rem]";

const layer = (depth: number) => ({ ["--depth" as string]: depth });

function Choice({ on, onClick, children, tone = "light" }: { on: boolean; onClick: () => void; children: ReactNode; tone?: "light" | "dark" | "red" }) {
  const off =
    tone === "light"
      ? "border-charcoal/20 bg-white text-charcoal hover:border-charcoal"
      : "border-white/35 text-white hover:border-white";
  const active = tone === "red" ? "border-white bg-white text-brand" : "border-brand bg-brand text-white";
  return (
    <button
      type="button"
      data-banner-control
      aria-pressed={on}
      onClick={onClick}
      className={`h-9 rounded-[6px] border px-3 text-[0.84rem] md:h-10 md:px-3.5 md:text-[0.88rem] font-semibold transition-colors ${on ? active : off}`}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ 1. Courier */

const courierTo = [
  { code: "US", label: "USA" },
  { code: "GB", label: "UK" },
  { code: "CA", label: "Canada" },
  { code: "AE", label: "UAE" },
  { code: "AU", label: "Australia" },
];

export function CourierBanner() {
  const [to, setTo] = useState(courierTo[0]);
  return (
    <div className={`${frame} bg-mist`}>
      {/* red field, cut on the logo's slant */}
      <div className="absolute inset-0 -z-10 bg-brand [clip-path:polygon(0_72%,100%_60%,100%_100%,0_100%)] md:[clip-path:polygon(64%_0,100%_0,100%_100%,50%_100%)]" />
      <div className="absolute inset-0 -z-10 bg-brand-dark [clip-path:polygon(0_92%,100%_86%,100%_100%,0_100%)] md:[clip-path:polygon(53.2%_77%,100%_77%,100%_100%,50%_100%)]" />
      <div className="b-layer absolute top-[4%] right-0 -z-10 hidden w-[62%] opacity-25 mix-blend-screen md:block" style={layer(10)}>
        <Image src="/images/world-dots.svg" alt="" width={1000} height={440} unoptimized className="w-full" />
      </div>

      <div className="b-layer absolute right-[-4%] -bottom-2 z-10 h-[49%] max-[380px]:h-[41%] md:right-[-3%] md:h-[72%] lg:right-[5%] lg:h-[97%] xl:right-[11%]" style={layer(22)}>
        <Image
          src="/images/courier-hd.webp"
          alt="AIRWAYS FIRST courier carrying a parcel"
          width={1943}
          height={2306}
          quality={90}
          priority
          sizes="(min-width: 768px) 620px, 330px"
          className="b-fly-r h-full w-auto max-w-none object-contain object-bottom"
        />
      </div>

      <div className={copy}>
        <div className="md:max-w-[50%] lg:max-w-[47%]">
          <h2 className={`b-rise text-charcoal ${heading}`}>
            Courier service <span className="text-brand">from your door to any country</span>
          </h2>
          <p className={`b-rise max-w-md text-ink-2 ${lead}`} style={{ ["--d" as string]: "90ms" }}>
            Pickup from Mumbai, Navi Mumbai, Thane and Pune.
            <span className="max-md:hidden"> Documents and parcels delivered to the receiver&apos;s address.</span>
          </p>
          <div className="b-rise mt-4 md:mt-8" style={{ ["--d" as string]: "170ms" }}>
            <p className="text-[0.88rem] font-semibold text-charcoal max-md:hidden" id="courier-to">
              Where do you want to send?
            </p>
            <div role="group" aria-label="Destination country" className="flex flex-wrap gap-1.5 md:mt-3 md:gap-2">
              {courierTo.map((c) => (
                <Choice key={c.code} on={to.code === c.code} onClick={() => setTo(c)}>
                  {c.label}
                </Choice>
              ))}
            </div>
            <ButtonLink href={`/request-a-quote?service=international-courier&to=${to.code}`} className="mt-4 md:mt-6">
              Get price to {to.label} <ArrowRight width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 2. PAN India same day */

const airports = [
  { code: "DEL", city: "Delhi" },
  { code: "BLR", city: "Bengaluru" },
  { code: "HYD", city: "Hyderabad" },
  { code: "MAA", city: "Chennai" },
  { code: "CCU", city: "Kolkata" },
];

export function PanIndiaBanner() {
  const [to, setTo] = useState(airports[0]);
  const lights = [0, 1, 2, 3, 4, 5, 6];
  return (
    <div className={`${frame} bg-charcoal text-white`}>
      {/* sky glow and runway */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_74%_62%,#59616c_0%,#343a42_45%,transparent_78%)] max-md:bg-[radial-gradient(110%_44%_at_60%_68%,#59616c_0%,#343a42_50%,transparent_82%)]" />
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-[24%] w-full md:h-[34%]" aria-hidden="true">
        <path d="M0 0h1000v300H0z" fill="#191c20" fillOpacity=".6" />
        <path d="M712 0h48l420 300H290z" fill="#262b31" />
        <path d="M734 24h4l4 30h-12zM728 82h16l6 44h-28zM719 164h34l10 62h-54zM706 262h60l8 38h-76z" fill="#fff" opacity=".8" />
        <path d="M0 0h1000v3H0z" fill="url(#hz)" />
        <defs>
          <linearGradient id="hz">
            <stop offset=".46" stopColor="#e31b23" stopOpacity="0" />
            <stop offset=".7" stopColor="#e31b23" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[24%] md:h-[34%]" aria-hidden="true">
        {lights.map((i) => {
          const t = (i / 6) ** 1.6;
          return [71.2 - t * 42, 76 + t * 42].map((x, k) => (
            <span
              key={`${i}-${k}`}
              className="runway-light absolute rounded-full bg-brand shadow-[0_0_12px_3px_rgb(227_27_35/0.7)]"
              style={{ left: `${x}%`, top: `${t * 100}%`, width: 4 + t * 9, height: 4 + t * 7, animationDelay: `${(6 - i) * 0.16}s` }}
            />
          ));
        })}
      </div>

      <div className="b-layer absolute right-[-22%] bottom-[13%] z-10 w-[118%] md:right-[-7%] md:bottom-[19%] md:w-[66%]" style={layer(30)}>
        <Image
          src="/images/plane-left-hd.webp"
          alt="AIRWAYS FIRST aircraft taking off with same day cargo"
          width={3000}
          height={968}
          quality={90}
          sizes="(min-width: 768px) 68vw, 120vw"
          className="b-fly h-auto w-full drop-shadow-[0_34px_26px_rgb(0_0_0/0.45)]"
        />
      </div>

      <div className={copy}>
        <div className="md:max-w-[54%]">
          <h2 className={`b-rise ${heading}`}>
            <span className="block">PAN India same day,</span> airport to airport
          </h2>
          <p className={`b-rise text-white/80 ${lead}`} style={{ ["--d" as string]: "90ms" }}>
            Delivery in 6-10 hours. From <strong className="font-semibold text-white">{expressRate.price} + GST</strong> for 1 kg.
          </p>
          <div className="b-rise mt-4 md:mt-8" style={{ ["--d" as string]: "170ms" }}>
            <div className="flex items-center gap-3 text-[1.75rem] md:gap-4 md:text-[2.6rem]">
              <FlapWord word="BOM" tiles={3} />
              <svg viewBox="0 0 70 20" className="w-12 text-brand md:w-[70px]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path className="route-dash" d="M2 10h56" />
                <path d="m56 3 10 7-10 7" strokeLinejoin="round" />
              </svg>
              <FlapWord word={to.code} tiles={3} />
              <span className="sr-only" aria-live="polite">
                Mumbai to {to.city}
              </span>
            </div>
            <div role="group" aria-label="Destination airport" className="mt-4 flex flex-wrap gap-2 md:mt-6 md:max-xl:max-w-[19rem]">
              {airports.map((a) => (
                <Choice key={a.code} tone="dark" on={to.code === a.code} onClick={() => setTo(a)}>
                  {a.city}
                </Choice>
              ))}
            </div>
            <ButtonLink
              href={`/request-a-quote?service=same-day-delivery&direction=domestic&fromCity=Mumbai&toCity=${to.city}`}
              tone="white"
              className="mt-4 md:mt-6"
            >
              Book Mumbai to {to.city} <ArrowRight width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 3. Air & sea */

const freight = {
  air: { label: "By air", text: "For urgent cargo. We book the flight and prepare the documents.", href: "/services/air-freight", cta: "Air freight" },
  sea: { label: "By sea", text: "For heavy and large cargo. Takes more time than air, but costs much less.", href: "/services/sea-freight", cta: "Sea freight" },
} as const;

export function AirSeaBanner() {
  const [mode, setMode] = useState<keyof typeof freight>("sea");
  const f = freight[mode];
  const air = mode === "air";
  const swap = "transition-[scale,translate,opacity] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]";
  return (
    <div className={`${frame} bg-white`}>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#fff_20%,#e6e8ec_80%)]" />
      <div className="b-layer absolute right-[-34%] bottom-[2%] z-10 w-[138%] md:right-[1.5%] md:bottom-[1%] md:w-[56%]" style={layer(16)}>
        <div className={`${swap} origin-bottom-right ${air ? "scale-[0.8]" : ""}`}>
          <div className="bob">
            <Image
              src="/images/ship-red.webp"
              alt="Red AIRWAYS FIRST container ship"
              width={3000}
              height={1473}
              quality={90}
              sizes="(min-width: 768px) 60vw, 140vw"
              className="b-sail h-auto w-full"
            />
          </div>
        </div>
      </div>
      {/* sea in front of the hull */}
      <svg viewBox="0 0 1600 120" preserveAspectRatio="none" className="swell absolute bottom-0 -left-[2%] z-[11] h-[11%] w-[108%]" aria-hidden="true">
        <path d="M0 26c90-18 170 14 270 4s170-24 280-6 190 16 290 2 180-20 280-4 190 16 270 4 140-8 210-2v96H0z" fill="#1f2328" />
        <path d="M0 58c120-14 210 12 330 2s230-16 350 0 230 10 340-2 210-10 320 2 170 4 260-4" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2" />
        <path d="M0 88c140-10 240 10 380 2s260-12 400 0 260 8 380-2 290-6 440 2" fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="2" />
      </svg>

      <div className="b-layer absolute right-[2%] bottom-[43%] z-[12] w-[42%] md:top-[5%] md:right-[17%] md:bottom-auto md:w-[33%]" style={layer(34)}>
        <div className={`${swap} origin-top-right md:origin-top ${air ? "scale-[1.5] translate-y-[55%] md:scale-[1.55] md:translate-y-[12%]" : ""}`}>
          <Image
            src="/images/plane-right-hd.webp"
            alt="AIRWAYS FIRST cargo aircraft"
            width={3000}
            height={952}
            quality={90}
            sizes="(min-width: 768px) 54vw, 80vw"
            className="b-fly-r h-auto w-full drop-shadow-[0_22px_16px_rgb(31_35_40/0.22)]"
          />
        </div>
      </div>

      <div className={copy}>
        <div className="md:max-w-[42%]">
          <h2 className={`b-rise text-charcoal ${heading}`}>
            Air and sea freight <span className="text-brand">for export and import</span>
          </h2>
          <div role="group" aria-label="Choose air or sea" className="b-rise mt-5 flex gap-2 md:mt-8" style={{ ["--d" as string]: "90ms" }}>
            {(Object.keys(freight) as (keyof typeof freight)[]).map((k) => (
              <Choice key={k} on={mode === k} onClick={() => setMode(k)}>
                {freight[k].label}
              </Choice>
            ))}
          </div>
          <p className={`b-rise max-w-sm text-ink-2 md:min-h-[3.6rem] ${lead}`} style={{ ["--d" as string]: "150ms" }} aria-live="polite">
            {f.text}
          </p>
          <div className="b-rise mt-4 md:mt-6" style={{ ["--d" as string]: "210ms" }}>
            <ButtonLink href={f.href}>
              {f.cta} details <ArrowRight width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 4. Mumbai to Russia */

export function RussiaScene() {
  return (
    <>
      <div className="b-layer absolute right-[42%] bottom-0 -z-10 w-[46%] text-brand-dark max-md:hidden md:w-[24%]" style={layer(6)}>
        <MumbaiSkyline className="w-full" />
      </div>
      <div className="b-layer absolute right-[-8%] bottom-0 -z-10 w-[108%] text-brand-dark md:right-0 md:w-[45%]" style={layer(10)}>
        <MoscowSkyline className="w-full" />
      </div>
      <svg viewBox="0 0 600 180" fill="none" stroke="#fff" className="absolute top-[13%] right-[8%] -z-10 hidden w-[47%] md:block" aria-hidden="true">
        <path className="route-dash" strokeWidth="2.5" strokeLinecap="round" strokeOpacity=".8" d="M10 170C120 20 420-20 588 120" />
        <circle cx="10" cy="170" r="6" fill="#fff" stroke="none" />
        <circle cx="588" cy="120" r="6" fill="#fff" stroke="none" />
      </svg>
      <div className="b-layer absolute right-[-8%] bottom-[9%] z-10 w-[116%] md:right-[1%] md:bottom-[21%] md:w-[53%]" style={layer(28)}>
        <Image
          src="/images/plane-front-hd.webp"
          alt="AIRWAYS FIRST aircraft"
          width={3000}
          height={953}
          quality={90}
          sizes="(min-width: 768px) 54vw, 116vw"
          className="b-fly h-auto w-full drop-shadow-[0_30px_22px_rgb(60_0_4/0.45)]"
        />
      </div>
    </>
  );
}

const audience = {
  business: { label: "Business", text: "Samples, trade documents and export cargo by courier, air or sea." },
  personal: { label: "Personal", text: "Parcels, gifts and student documents, collected from your home." },
} as const;

export function RussiaBanner() {
  const [who, setWho] = useState<keyof typeof audience>("business");
  return (
    <div className={`${frame} bg-brand text-white`}>
      <RussiaScene />
      <div className={copy}>
        <div className="md:max-w-[44%]">
          <RussiaFlag outline="light" className="b-rise mb-4 h-7 md:mb-6 md:h-10" />
          <h2 className={`b-rise ${heading}`}>Mumbai to Russia courier and cargo</h2>
          <div role="group" aria-label="Business or personal shipment" className="b-rise mt-5 flex gap-2 md:mt-8" style={{ ["--d" as string]: "90ms" }}>
            {(Object.keys(audience) as (keyof typeof audience)[]).map((k) => (
              <Choice key={k} tone="red" on={who === k} onClick={() => setWho(k)}>
                {audience[k].label}
              </Choice>
            ))}
          </div>
          <p className={`b-rise max-w-sm md:min-h-[3.6rem] ${lead}`} style={{ ["--d" as string]: "150ms" }} aria-live="polite">
            {audience[who].text}
          </p>
          <div className="b-rise mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-6" style={{ ["--d" as string]: "210ms" }}>
            <ButtonLink href="/request-a-quote?to=RU" tone="white">
              <RussiaFlag /> Get price to Russia <ArrowRight width={18} height={18} />
            </ButtonLink>
            <Link href={`/mumbai-to-russia#${who}`} className="font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white">
              See details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

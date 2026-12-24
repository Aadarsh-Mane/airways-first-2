"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight } from "@/components/ui/icons";
import { VOLUMETRIC_DIVISOR, volumetricKg } from "@/lib/utils/weight";

const field =
  "h-12 w-full rounded-[7px] border border-line bg-white px-3.5 text-[1rem] text-charcoal tabular-nums placeholder:text-ink-3 focus:border-charcoal focus:outline-none";
const n = (s: string) => {
  const v = Number(s);
  return Number.isFinite(v) && v > 0 ? v : 0;
};
const f = (v: number, d = 2) => (v ? v.toLocaleString("en-IN", { maximumFractionDigits: d }) : "0");

/** Volumetric / chargeable weight calculator. One formula (÷ 5,000) for every service. Never shows a price. */
export function WeightCalculator() {
  const id = useId();
  const [v, setV] = useState({ l: "40", w: "30", h: "30", kg: "5", pk: "1" });
  const pk = Math.max(1, Math.floor(n(v.pk)) || 1);
  const [l, w, h] = [n(v.l), n(v.w), n(v.h)];
  const actual = n(v.kg);
  const volumetric = volumetricKg(l, w, h, pk);
  const chargeable = Math.max(actual, volumetric);
  const cbm = (l * w * h * pk) / 1_000_000;
  const divisor = VOLUMETRIC_DIVISOR.toLocaleString("en-IN");

  const inp = (k: keyof typeof v, label: string, unit: string) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="mb-1.5 block text-[0.8rem] font-semibold text-ink-2">
        {label} <span className="font-normal text-ink-3">({unit})</span>
      </label>
      <input
        id={`${id}-${k}`}
        inputMode="decimal"
        className={field}
        value={v[k]}
        onChange={(e) => setV({ ...v, [k]: e.target.value.replace(/[^0-9.]/g, "") })}
      />
    </div>
  );

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[var(--radius-panel)] ring-1 ring-line lg:grid-cols-12">
      <div className="bg-mist p-6 sm:p-8 lg:col-span-6">
        <h3 className="text-[1.1rem] font-semibold">Your package</h3>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {inp("l", "Length", "cm")}
          {inp("w", "Width", "cm")}
          {inp("h", "Height", "cm")}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {inp("kg", "Actual weight", "kg, total")}
          {inp("pk", "Packages", "same size")}
        </div>
        <p className="mt-5 text-[0.86rem] leading-relaxed text-ink-2">
          Measure the packed box from outside and round up to the next centimetre.
        </p>
      </div>

      <div className="flex flex-col bg-white p-6 sm:p-8 lg:col-span-6" aria-live="polite">
        <dl>
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <dt className="font-medium">Actual weight</dt>
            <dd className="font-display text-[1.15rem] font-semibold tabular-nums">{f(actual)} kg</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-4">
            <dt className="font-medium">
              Volume weight
              <span className="mt-0.5 block text-[0.84rem] font-normal text-ink-2 tabular-nums">
                {f(l)} × {f(w)} × {f(h)}
                {pk > 1 ? ` × ${pk}` : ""} ÷ {divisor}
              </span>
            </dt>
            <dd className="font-display text-[1.15rem] font-semibold tabular-nums">{f(volumetric)} kg</dd>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 rounded-[8px] bg-charcoal px-5 py-4 text-white">
            <dt className="font-medium">Chargeable weight</dt>
            <dd className="font-display text-[1.9rem] leading-none font-semibold tabular-nums">{f(chargeable)} kg</dd>
          </div>
        </dl>
        <p className="mt-4 text-[0.88rem] leading-relaxed text-ink-2">
          Actual or volume weight, whichever is higher, is charged. We use ÷ {divisor} for courier, air, sea, road and rail.
          {cbm > 0 && <> Total volume: {f(cbm, 3)} m³.</>}
        </p>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-2">This is an estimate. The final weight is checked at booking.</p>
        <Link href="/request-a-quote" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
          Get a price for this shipment <ArrowRight width={18} height={18} />
        </Link>
      </div>
    </div>
  );
}

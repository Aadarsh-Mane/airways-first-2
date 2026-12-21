"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight } from "@/components/ui/icons";

const field =
  "h-12 w-full rounded-[7px] border border-line bg-white px-3.5 text-[1rem] text-charcoal tabular-nums placeholder:text-ink-3 focus:border-charcoal focus:outline-none";
const n = (s: string) => {
  const v = Number(s);
  return Number.isFinite(v) && v > 0 ? v : 0;
};
const f = (v: number, d = 2) => (v ? v.toLocaleString("en-IN", { maximumFractionDigits: d }) : "—");

/** Volumetric / chargeable weight calculator. Shows weights only — never a price. */
export function WeightCalculator() {
  const id = useId();
  const [v, setV] = useState({ l: "40", w: "30", h: "30", kg: "5", pk: "1" });
  const pk = Math.max(1, Math.floor(n(v.pk)) || 1);
  const vol = n(v.l) * n(v.w) * n(v.h) * pk;
  const actual = n(v.kg);
  const rows = [
    { label: "Express courier", div: 5000 },
    { label: "Air cargo", div: 6000 },
  ].map((r) => {
    const volumetric = vol / r.div;
    return { ...r, volumetric, chargeable: Math.max(actual, volumetric) };
  });
  const cbm = vol / 1_000_000;

  const inp = (k: keyof typeof v, label: string, unit: string) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="mb-1.5 block text-[0.75rem] font-semibold text-ink-2">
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
        <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">Your package</p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {inp("l", "Length", "cm")}
          {inp("w", "Width", "cm")}
          {inp("h", "Height", "cm")}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {inp("kg", "Actual weight", "kg, total")}
          {inp("pk", "Packages", "same size")}
        </div>
        <p className="mt-5 text-[0.8rem] leading-relaxed text-ink-3">
          Measure the outside of the packed box at its widest points, rounded up to the next centimetre.
        </p>
      </div>
      <div className="bg-white p-6 sm:p-8 lg:col-span-6" aria-live="polite">
        <table className="w-full text-left">
          <caption className="sr-only">Chargeable weight by service</caption>
          <thead>
            <tr className="border-b border-line text-[0.68rem] tracking-[0.14em] text-ink-3 uppercase">
              <th scope="col" className="pb-2.5 font-semibold">Service</th>
              <th scope="col" className="pb-2.5 text-right font-semibold">Volumetric</th>
              <th scope="col" className="pb-2.5 text-right font-semibold">Chargeable</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line">
                <th scope="row" className="py-4 pr-2 font-medium">
                  {r.label}
                  <span className="block text-[0.74rem] font-normal text-ink-3">L×W×H ÷ {r.div.toLocaleString("en-IN")}</span>
                </th>
                <td className="py-4 text-right tabular-nums text-ink-2">{f(r.volumetric)} kg</td>
                <td className="py-4 text-right font-display text-[1.25rem] font-semibold tabular-nums">
                  {f(r.chargeable)} <span className="text-[0.8rem] font-medium text-ink-3">kg</span>
                </td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-4 pr-2 font-medium">
                Sea, road &amp; rail
                <span className="block text-[0.74rem] font-normal text-ink-3">Cargo volume</span>
              </th>
              <td />
              <td className="py-4 text-right font-display text-[1.25rem] font-semibold tabular-nums">
                {f(cbm, 3)} <span className="text-[0.8rem] font-medium text-ink-3">m³</span>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="mt-4 text-[0.8rem] leading-relaxed text-ink-3">
          {actual && rows[0].volumetric > actual
            ? "This package is charged on its size, not its weight. A smaller box would lower the cost. "
            : ""}
          Estimates only — the carrier&apos;s own measurement applies.
        </p>
        <Link href="/request-a-quote" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
          Get a price for this shipment <ArrowRight width={18} height={18} />
        </Link>
      </div>
    </div>
  );
}

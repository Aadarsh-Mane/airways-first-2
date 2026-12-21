"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { CountrySelect } from "@/components/forms/CountrySelect";
import { ArrowRight, Box, Check, Document, Mail, Search, WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { submitLead } from "@/lib/leads";
import { cleanMobileInput, mobileError, normaliseMobile } from "@/lib/utils/phone";

type Tab = "quote" | "track";
type QuoteData = { type: "Document" | "Parcel"; origin: string; destination: string; weight: string; mobile: string };

const field =
  "h-12 w-full rounded-[7px] border border-line bg-mist px-3.5 text-[0.95rem] text-charcoal placeholder:text-ink-3 transition-colors focus:border-charcoal focus:bg-white focus:outline-none aria-[invalid=true]:border-brand";
const label = "mb-1.5 block text-[0.78rem] font-semibold text-ink-2";

export function ShipmentConsole() {
  const id = useId();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("quote");
  const [data, setData] = useState<QuoteData>({ type: "Parcel", origin: "Mumbai, India", destination: "", weight: "", mobile: "" });
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteData, string>>>({});
  const [submitted, setSubmitted] = useState<QuoteData | null>(null);
  const [awb, setAwb] = useState("");
  const [awbError, setAwbError] = useState("");

  const onQuote = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const next: typeof errors = {};
    if (!data.origin.trim()) next.origin = "Enter a pickup city.";
    if (!data.destination) next.destination = "Choose a destination country.";
    const w = Number(data.weight);
    if (!data.weight || Number.isNaN(w) || w <= 0) next.weight = "Enter the weight in kg.";
    else if (w > 100000) next.weight = "For cargo above 100 tonnes, contact our team.";
    const m = mobileError(data.mobile);
    if (m) next.mobile = m;
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`${id}-${Object.keys(next)[0] === "destination" ? "dest" : Object.keys(next)[0]}`)?.focus();
      return;
    }
    const clean = { ...data, mobile: normaliseMobile(data.mobile) ?? data.mobile };
    setSending(true);
    await submitLead("home-quick-quote", clean.mobile, {
      shipmentType: clean.type,
      origin: clean.origin,
      destination: clean.destination,
      weightKg: clean.weight,
    });
    setSending(false);
    setSubmitted(clean);
  };

  const onTrack = (e: FormEvent) => {
    e.preventDefault();
    const v = awb.trim();
    if (!/^[A-Za-z0-9-]{6,30}$/.test(v)) {
      setAwbError("Enter a valid AWB / tracking number (6–30 letters or digits).");
      return;
    }
    setAwbError("");
    router.push(`/track-shipment?awb=${encodeURIComponent(v)}`);
  };

  const summary = submitted
    ? `Hello AIRWAYS FIRST, I would like a quotation.\n\nShipment: ${submitted.type}\nFrom: ${submitted.origin}\nTo: ${submitted.destination}\nWeight: ${submitted.weight} kg\nMobile: ${submitted.mobile}`
    : "";

  const tabBtn = (t: Tab, text: string, short: string, Icon: typeof Box) => (
    <button
      type="button"
      role="tab"
      id={`${id}-tab-${t}`}
      aria-selected={tab === t}
      aria-controls={`${id}-panel-${t}`}
      onClick={() => setTab(t)}
      className={`relative inline-flex h-14 flex-1 items-center justify-center gap-2.5 px-4 text-[0.92rem] font-semibold whitespace-nowrap transition-colors sm:flex-none sm:justify-start sm:px-7 ${
        tab === t ? "bg-white text-charcoal" : "text-white/80 hover:text-white"
      }`}
    >
      <Icon width={18} height={18} className={tab === t ? "text-brand" : ""} />
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{text}</span>
      {tab === t && <span className="absolute inset-x-0 top-0 h-[3px] bg-brand" />}
    </button>
  );

  return (
    <div
      id="quote"
      className="relative overflow-hidden rounded-[var(--radius-panel)] bg-white shadow-[0_30px_60px_-30px_rgb(31_35_40/0.45)] ring-1 ring-line"
    >
      <div role="tablist" aria-label="Shipment tools" className="flex bg-charcoal">
        {tabBtn("quote", "Get a Shipping Quote", "Get a Quote", Box)}
        {tabBtn("track", "Track Shipment", "Track", Search)}
      </div>

      {/* QUOTE */}
      <div
        role="tabpanel"
        id={`${id}-panel-quote`}
        aria-labelledby={`${id}-tab-quote`}
        hidden={tab !== "quote"}
        className="p-5 sm:p-7"
      >
        {!submitted ? (
          <form noValidate onSubmit={onQuote}>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:items-end xl:grid-cols-[auto_1fr_1fr_0.7fr_1fr_auto]">
              <fieldset>
                <legend className={label}>Shipment type</legend>
                <div className="grid h-12 grid-cols-2 rounded-[7px] border border-line bg-mist p-1">
                  {(["Document", "Parcel"] as const).map((t) => (
                    <label
                      key={t}
                      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[5px] px-3 text-[0.88rem] font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand ${
                        data.type === t ? "bg-white text-charcoal shadow-sm" : "text-ink-2"
                      }`}
                    >
                      <input
                        type="radio"
                        name="type"
                        value={t}
                        checked={data.type === t}
                        onChange={() => setData({ ...data, type: t })}
                        className="sr-only"
                      />
                      {t === "Document" ? <Document width={16} height={16} /> : <Box width={16} height={16} />}
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor={`${id}-origin`} className={label}>
                  Origin
                </label>
                <input
                  id={`${id}-origin`}
                  className={field}
                  value={data.origin}
                  onChange={(e) => setData({ ...data, origin: e.target.value })}
                  aria-invalid={!!errors.origin}
                  aria-describedby={errors.origin ? `${id}-origin-err` : undefined}
                  autoComplete="address-level2"
                />
                {errors.origin && (
                  <p id={`${id}-origin-err`} className="mt-1 text-[0.78rem] text-brand">
                    {errors.origin}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${id}-dest`} className={label}>
                  Destination country
                </label>
                <CountrySelect
                  id={`${id}-dest`}
                  value={data.destination}
                  onChange={(v) => setData({ ...data, destination: v })}
                  invalid={!!errors.destination}
                  describedBy={errors.destination ? `${id}-dest-err` : undefined}
                />
                {errors.destination && (
                  <p id={`${id}-dest-err`} className="mt-1 text-[0.78rem] text-brand">
                    {errors.destination}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${id}-weight`} className={label}>
                  Weight (kg)
                </label>
                <input
                  id={`${id}-weight`}
                  className={field}
                  inputMode="decimal"
                  placeholder="e.g. 2.5"
                  value={data.weight}
                  onChange={(e) => setData({ ...data, weight: e.target.value.replace(/[^0-9.]/g, "") })}
                  aria-invalid={!!errors.weight}
                  aria-describedby={errors.weight ? `${id}-weight-err` : undefined}
                />
                {errors.weight && (
                  <p id={`${id}-weight-err`} className="mt-1 text-[0.78rem] text-brand">
                    {errors.weight}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${id}-mobile`} className={label}>
                  Mobile number <span className="text-brand" aria-hidden="true">*</span>
                </label>
                <input
                  id={`${id}-mobile`}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  aria-required="true"
                  className={field}
                  placeholder="10-digit mobile"
                  value={data.mobile}
                  onChange={(e) => setData({ ...data, mobile: cleanMobileInput(e.target.value) })}
                  aria-invalid={!!errors.mobile}
                  aria-describedby={errors.mobile ? `${id}-mobile-err` : undefined}
                />
                {errors.mobile && (
                  <p id={`${id}-mobile-err`} className="mt-1 text-[0.78rem] text-brand">
                    {errors.mobile}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] bg-brand px-7 text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-70 md:col-span-2 lg:col-span-1"
              >
                {sending ? "Sending…" : "Get Price"} <ArrowRight width={18} height={18} />
              </button>
            </div>
            <p className="mt-4 text-[0.8rem] text-ink-3">
              <span className="text-brand">*</span> Mobile number is required so our team can call you with the
              quote. Prices depend on actual and volumetric weight, service level and contents.
            </p>
          </form>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center" aria-live="polite">
            <div className="flex gap-4">
              <span className="mt-0.5 inline-grid size-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                <Check width={20} height={20} />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-charcoal">Enquiry received — we&apos;ll call you</p>
                <p className="mt-1 text-[0.92rem] text-ink-2">
                  {submitted.type} · {submitted.origin} → {submitted.destination} · {submitted.weight} kg. Our team will
                  call you on <strong className="text-charcoal">{submitted.mobile}</strong> with the price, service and
                  transit time. For a faster reply, send the details on WhatsApp too.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-2 text-[0.85rem] font-semibold text-ink-2 underline underline-offset-4 hover:text-charcoal"
                >
                  Edit details
                </button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappLink(company.whatsappNumber, summary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] bg-brand px-6 font-semibold text-white hover:bg-brand-dark"
              >
                <WhatsApp width={18} height={18} /> Send on WhatsApp
              </a>
              <a
                href={`mailto:${company.email}?subject=${encodeURIComponent(
                  `Quotation request — ${submitted.destination}`,
                )}&body=${encodeURIComponent(summary)}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] border border-charcoal/25 px-6 font-semibold text-charcoal hover:border-charcoal"
              >
                <Mail width={18} height={18} /> Send by Email
              </a>
            </div>
          </div>
        )}
      </div>

      {/* TRACK */}
      <div
        role="tabpanel"
        id={`${id}-panel-track`}
        aria-labelledby={`${id}-tab-track`}
        hidden={tab !== "track"}
        className="p-5 sm:p-7"
      >
        <form noValidate onSubmit={onTrack} className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <label htmlFor={`${id}-awb`} className={label}>
              AWB / Tracking number
            </label>
            <input
              id={`${id}-awb`}
              className={field}
              placeholder="Enter your AWB number"
              value={awb}
              onChange={(e) => setAwb(e.target.value)}
              aria-invalid={!!awbError}
              aria-describedby={awbError ? `${id}-awb-err` : undefined}
              autoComplete="off"
            />
            {awbError && (
              <p id={`${id}-awb-err`} className="mt-1 text-[0.78rem] text-brand">
                {awbError}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] bg-brand px-8 font-semibold text-white hover:bg-brand-dark"
          >
            Track Shipment <ArrowRight width={18} height={18} />
          </button>
        </form>
        <p className="mt-4 text-[0.8rem] text-ink-3">
          Your AWB number is on the booking receipt we share at the time of pickup.
        </p>
      </div>
    </div>
  );
}

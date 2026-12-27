"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { CountrySelect } from "@/components/forms/CountrySelect";
import { OriginCity } from "@/components/forms/OriginCity";
import { ArrowRight } from "@/components/ui/icons";
import { submitLead } from "@/lib/leads";
import { cleanMobileInput, mobileError, normaliseMobile } from "@/lib/utils/phone";

type Kind = "export" | "import" | "domestic";

const field =
  "h-12 w-full rounded-[7px] border border-line bg-mist px-3.5 text-[0.95rem] text-charcoal placeholder:text-ink-3 transition-colors focus:border-charcoal focus:bg-white focus:outline-none aria-[invalid=true]:border-brand";
const lbl = "mb-1.5 block text-[0.75rem] font-semibold text-ink-2";

/** Short first step of a quote: passes route + weight on to /request-a-quote. */
export function QuickEnquiry({ service, kind, title, heading, defaultCountry = "" }: { service: string; kind: Kind; title: string; heading?: string; defaultCountry?: string }) {
  const id = useId();
  const router = useRouter();
  const [country, setCountry] = useState(defaultCountry);
  const [fromCity, setFromCity] = useState(kind === "import" ? "" : "Mumbai");
  const [toCity, setToCity] = useState("");
  const [weight, setWeight] = useState("");
  const [mobile, setMobile] = useState("");
  const [err, setErr] = useState("");
  const [mobileErr, setMobileErr] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const routeErr =
      kind !== "domestic" && !country
        ? "Choose a country to continue."
        : kind === "domestic" && (!fromCity.trim() || !toCity.trim())
          ? "Enter both cities to continue."
          : "";
    const mErr = mobileError(mobile);
    setErr(routeErr);
    setMobileErr(mErr);
    if (routeErr || mErr) {
      if (!routeErr && mErr) document.getElementById(`${id}-m`)?.focus();
      return;
    }
    const phone = normaliseMobile(mobile) ?? mobile;
    setSending(true);
    await submitLead("service-quick-enquiry", phone, {
      service,
      direction: kind,
      ...(kind === "domestic" ? { route: `${fromCity.trim()} → ${toCity.trim()}` } : { [kind === "import" ? "originCountry" : "destination"]: country }),
      ...(kind === "export" && fromCity.trim() ? { origin: fromCity.trim() } : {}),
      ...(Number(weight) > 0 ? { weightKg: weight } : {}),
    });
    const q = new URLSearchParams({ service });
    if (kind === "import") q.set("direction", "import");
    if (kind === "domestic") q.set("direction", "domestic");
    if (kind === "export" && country) q.set("to", country);
    if (kind === "export" && fromCity.trim()) q.set("fromCity", fromCity.trim());
    if (kind === "import" && country) q.set("from", country);
    if (kind === "domestic") {
      q.set("fromCity", fromCity.trim());
      q.set("toCity", toCity.trim());
    }
    if (Number(weight) > 0) q.set("weight", weight);
    q.set("phone", phone);
    router.push(`/request-a-quote?${q.toString()}`);
  };

  return (
    <form noValidate onSubmit={submit} className="overflow-hidden rounded-[var(--radius-panel)] bg-white shadow-[0_30px_60px_-34px_rgb(31_35_40/0.45)] ring-1 ring-line">
      <div className="flex items-center justify-between bg-charcoal px-5 py-3.5 text-white">
        <span className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase">Quick enquiry</span>
        <span className="flex items-center gap-1.5 text-[0.72rem] text-white/60">
          <span className="text-brand">●</span> Step 1 of 2
        </span>
      </div>
      <div className="space-y-4 p-5">
        <p className="font-display text-[1.05rem] leading-snug font-semibold">{heading ?? `Get a price for ${title.toLowerCase()}`}</p>
        {kind === "domestic" ? (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${id}-f`} className={lbl}>From city</label>
              <OriginCity id={`${id}-f`} className={field} value={fromCity} onChange={setFromCity} />
            </div>
            <div>
              <label htmlFor={`${id}-t`} className={lbl}>To city</label>
              <input id={`${id}-t`} className={field} placeholder="e.g. Pune" value={toCity} onChange={(e) => setToCity(e.target.value)} />
            </div>
          </div>
        ) : (
          <div className={kind === "export" ? "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3 lg:grid-cols-1 lg:gap-4" : ""}>
            {kind === "export" && (
              <div>
                <label htmlFor={`${id}-f`} className={lbl}>Pickup city</label>
                <OriginCity id={`${id}-f`} className={field} value={fromCity} onChange={setFromCity} />
              </div>
            )}
            <div>
            <label htmlFor={`${id}-c`} className={lbl}>{kind === "import" ? "Shipping from" : "Shipping to"}</label>
            <CountrySelect id={`${id}-c`} value={country} onChange={setCountry} invalid={!!err && !country} />
            </div>
          </div>
        )}
        <div>
          <label htmlFor={`${id}-w`} className={lbl}>
            Approx. weight <span className="font-normal text-ink-3">(kg, optional)</span>
          </label>
          <input id={`${id}-w`} inputMode="decimal" className={field} placeholder="e.g. 25" value={weight} onChange={(e) => setWeight(e.target.value.replace(/[^0-9.]/g, ""))} />
        </div>
        <div>
          <label htmlFor={`${id}-m`} className={lbl}>
            Mobile number <span className="text-brand" aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-m`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-required="true"
            className={field}
            placeholder="10-digit mobile"
            value={mobile}
            onChange={(e) => setMobile(cleanMobileInput(e.target.value))}
            aria-invalid={!!mobileErr}
            aria-describedby={mobileErr ? `${id}-m-err` : undefined}
          />
          {mobileErr && (
            <p id={`${id}-m-err`} className="mt-1 text-[0.78rem] text-brand">
              {mobileErr}
            </p>
          )}
        </div>
        {err && <p className="text-[0.8rem] text-brand" role="alert">{err}</p>}
        <button type="submit" disabled={sending} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[7px] bg-brand px-5 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-70">
          {sending ? "Please wait…" : "Continue"} <ArrowRight width={18} height={18} />
        </button>
        <p className="text-center text-[0.75rem] text-ink-3">Next step: cargo details. We will call you on this number.</p>
      </div>
    </form>
  );
}

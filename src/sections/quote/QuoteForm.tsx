"use client";

import Link from "next/link";
import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { CountrySelect } from "@/components/forms/CountrySelect";
import { OriginCity } from "@/components/forms/OriginCity";
import { ArrowRight, Check, Mail, WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { submitLead } from "@/lib/leads";
import { cleanMobileInput, mobileError, normaliseMobile } from "@/lib/utils/phone";
import { VOLUMETRIC_DIVISOR, volumetricKg } from "@/lib/utils/weight";

type Direction = "export" | "import" | "domestic";

export type QuoteInitial = { service?: string; to?: string; from?: string; direction?: Direction; fromCity?: string; toCity?: string; weight?: string; phone?: string };

const intlModes = [
  { id: "international-courier", label: "International Courier", hint: "Documents & parcels" },
  { id: "door-to-door-courier", label: "Door-to-Door", hint: "Home to home" },
  { id: "air-freight", label: "Air Freight", hint: "Commercial air cargo" },
  { id: "sea-freight", label: "Sea Freight", hint: "Heavy or large cargo" },
  { id: "airport-to-airport", label: "Airport-to-Airport", hint: "Drop and collect at airport" },
  { id: "not-sure", label: "Not sure", hint: "We will suggest" },
];
const domesticModes = [
  { id: "same-day-delivery", label: "Same-Day Delivery", hint: "Airport to airport, 6-10 hours" },
  { id: "road-freight", label: "Road Freight", hint: "By truck" },
  { id: "railway-freight", label: "Railway Freight", hint: "By train, long distance" },
  { id: "warehousing", label: "Warehousing", hint: "Storage" },
  { id: "not-sure", label: "Not sure", hint: "We will suggest" },
];
const cargoTypes = [
  "Documents",
  "Parcel / samples",
  "Commercial goods",
  "Personal items",
  "Chemicals / dangerous goods",
  "Food / agricultural",
  "Machinery / heavy cargo",
  "Other",
];

const modeLabel = (id: string) => [...intlModes, ...domesticModes].find((m) => m.id === id)?.label ?? "";

/** Same divisor for every transport service. Warehousing is priced on space, so it shows volume only. */
const divisorFor = (mode: string) => (mode === "warehousing" ? null : VOLUMETRIC_DIVISOR);

const field =
  "h-12 w-full rounded-[7px] border border-line bg-mist px-3.5 text-[0.95rem] text-charcoal placeholder:text-ink-3 transition-colors focus:border-charcoal focus:bg-white focus:outline-none aria-[invalid=true]:border-brand";
const lbl = "mb-1.5 block text-[0.78rem] font-semibold text-ink-2";
const num = (s: string) => {
  const n = Number(s);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const fmt = (n: number, d = 2) => (n ? n.toLocaleString("en-IN", { maximumFractionDigits: d }) : "—");

type Data = {
  name: string;
  company: string;
  email: string;
  phone: string;
  direction: Direction;
  originCity: string;
  originCountry: string;
  destCity: string;
  destCountry: string;
  mode: string;
  cargo: string;
  weight: string;
  pkgs: string;
  l: string;
  w: string;
  h: string;
  notes: string;
};
type Errors = Partial<Record<keyof Data, string>>;

function Box({ code, title, children, note }: { code: string; title: string; children: ReactNode; note?: string }) {
  return (
    <fieldset className="border-t border-line px-5 py-7 sm:px-8 sm:py-8">
      <legend className="sr-only">{title}</legend>
      <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="inline-grid h-6 min-w-9 place-items-center rounded-[4px] bg-charcoal px-1.5 text-[0.7rem] font-bold tracking-wider text-white tabular-nums">
          {code}
        </span>
        <h2 className="font-display text-[1.15rem] font-semibold text-charcoal">{title}</h2>
        {note && <p className="w-full text-[0.84rem] text-ink-3 sm:ml-auto sm:w-auto">{note}</p>}
      </div>
      {children}
    </fieldset>
  );
}

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? (
    <p id={id} className="mt-1 text-[0.78rem] text-brand">
      {msg}
    </p>
  ) : null;
}

export function QuoteForm({ initial }: { initial: QuoteInitial }) {
  const id = useId();
  const initialDirection: Direction =
    initial.direction ??
    (initial.service === "import-shipment"
      ? "import"
      : domesticModes.some((m) => m.id === initial.service && m.id !== "not-sure")
        ? "domestic"
        : "export");
  const [d, setD] = useState<Data>({
    name: "",
    company: "",
    email: "",
    phone: initial.phone ?? "",
    direction: initialDirection,
    originCity: initial.fromCity ?? (initialDirection === "import" ? "" : "Mumbai"),
    originCountry: initialDirection === "import" ? (initial.from ?? "") : "India",
    destCity: initial.toCity ?? (initialDirection === "import" ? "Mumbai" : ""),
    destCountry: initialDirection === "import" ? "India" : initialDirection === "domestic" ? "India" : (initial.to ?? ""),
    mode:
      initial.service && [...intlModes, ...domesticModes].some((m) => m.id === initial.service) ? initial.service : "",
    cargo: "",
    weight: initial.weight ?? "",
    pkgs: "1",
    l: "",
    w: "",
    h: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [recorded, setRecorded] = useState(true);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));

  const setDirection = (dir: Direction) =>
    setD((p) => ({
      ...p,
      direction: dir,
      mode: "",
      originCountry: dir === "import" ? "" : "India",
      destCountry: dir === "export" ? "" : "India",
      originCity: dir === "import" ? "" : p.originCity || "Mumbai",
      destCity: dir === "import" ? p.destCity || "Mumbai" : dir === "export" ? "" : p.destCity,
    }));

  const modes = d.direction === "domestic" ? domesticModes : intlModes;

  // Weight maths — shown as an estimate only, never as a price.
  const calc = useMemo(() => {
    const pk = Math.max(1, Math.floor(num(d.pkgs)) || 1);
    const l = num(d.l),
      w = num(d.w),
      h = num(d.h);
    const actual = num(d.weight);
    const hasDims = l > 0 && w > 0 && h > 0;
    const cbm = hasDims ? (l * w * h * pk) / 1_000_000 : 0;
    const div = divisorFor(d.mode);
    const vol = hasDims && div ? volumetricKg(l, w, h, pk) : 0;
    const chargeable = div ? Math.max(actual, vol) : actual;
    return { pk, actual, hasDims, cbm, div, vol, chargeable, volWins: vol > actual && vol > 0 };
  }, [d.pkgs, d.l, d.w, d.h, d.weight, d.mode]);

  const validate = () => {
    const e: Errors = {};
    if (d.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Enter a valid email address.";
    const m = mobileError(d.phone);
    if (m) e.phone = m;
    if (!d.originCity.trim()) e.originCity = "Enter the pickup city.";
    if (!d.originCountry) e.originCountry = "Choose the origin country.";
    if (!d.destCity.trim() && d.direction !== "export") e.destCity = "Enter the delivery city.";
    if (!d.destCountry) e.destCountry = "Choose the destination country.";
    if (!d.mode) e.mode = "Select a service, or select Not sure.";
    if (!d.cargo) e.cargo = "Choose what you are shipping.";
    if (!num(d.weight)) e.weight = "Enter the total weight in kg.";
    return e;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (sending) return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    const phone = normaliseMobile(d.phone) ?? d.phone;
    setD((p) => ({ ...p, phone }));
    setSending(true);
    const ok = await submitLead("request-a-quote", phone, {
      name: d.name,
      company: d.company,
      email: d.email,
      direction: d.direction,
      route,
      service: modeLabel(d.mode),
      cargo: d.cargo,
      weightKg: d.weight,
      packages: String(calc.pk),
      dimensionsCm: dims,
      notes: d.notes,
    });
    setSending(false);
    setRecorded(ok);
    setSent(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const route = `${[d.originCity, d.originCountry].filter(Boolean).join(", ")} → ${[d.destCity, d.destCountry]
    .filter(Boolean)
    .join(", ")}`;
  const dims = calc.hasDims ? `${d.l} × ${d.w} × ${d.h} cm` : "Not provided";
  const message = [
    "Hello AIRWAYS FIRST, I would like a detailed quotation.",
    "",
    `Name: ${d.name}${d.company ? ` (${d.company})` : ""}`,
    `Email: ${d.email}`,
    `Mobile: ${d.phone}`,
    "",
    `Shipment: ${d.direction === "export" ? "Export from India" : d.direction === "import" ? "Import into India" : "Within India"}`,
    `Route: ${route}`,
    `Service: ${modeLabel(d.mode)}`,
    `Cargo: ${d.cargo}`,
    `Packages: ${calc.pk}`,
    `Total weight: ${d.weight} kg`,
    `Dimensions (per package): ${dims}`,
    d.notes.trim() ? `\nRequirements: ${d.notes.trim()}` : "",
  ]
    .filter((x) => x !== "")
    .join("\n");

  const errProps = (k: keyof Data) => ({
    id: `${id}-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined,
  });

  if (sent) {
    return (
      <div className="rounded-[var(--radius-panel)] bg-white ring-1 ring-line" aria-live="polite">
        <div className="flex items-center gap-3 bg-charcoal px-6 py-4 text-white sm:px-8">
          <span className="inline-grid size-8 place-items-center rounded-full bg-brand">
            <Check width={18} height={18} />
          </span>
          <p className="font-display font-semibold">{recorded ? "Enquiry received" : "Your enquiry is ready to send"}</p>
        </div>
        <div className="p-6 sm:p-8">
          <p className="max-w-xl leading-relaxed text-ink-2">
            {recorded ? (
              <>
                Thank you. We will call you on <strong className="text-charcoal">{d.phone}</strong> with the price and delivery time, usually on the same working day. For a faster reply, send the details on WhatsApp also.
              </>
            ) : (
              <>
                Please send it to us on WhatsApp or email. We will reply with the price and delivery time, usually on the same working day.
              </>
            )}
          </p>
          <dl className="mt-7 grid grid-cols-1 border-t border-line text-[0.93rem] sm:grid-cols-2">
            {[
              ["Route", route],
              ["Service", modeLabel(d.mode)],
              ["Cargo", d.cargo],
              ["Weight", `${d.weight} kg · ${calc.pk} package${calc.pk > 1 ? "s" : ""}`],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-line py-3.5 sm:odd:pr-6 sm:even:pl-6">
                <dt className="text-[0.72rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">{k}</dt>
                <dd className="mt-1 font-medium text-charcoal">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappLink(company.whatsappNumber, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] bg-brand px-6 font-semibold text-white hover:bg-brand-dark"
            >
              <WhatsApp width={18} height={18} /> Send on WhatsApp
            </a>
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent(`Quotation request: ${route}`)}&body=${encodeURIComponent(message)}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] border border-charcoal/25 px-6 font-semibold text-charcoal hover:border-charcoal"
            >
              <Mail width={18} height={18} /> Send by Email
            </a>
          </div>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-5 text-[0.88rem] font-semibold text-ink-2 underline underline-offset-4 hover:text-charcoal"
          >
            Edit the details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <form
        noValidate
        onSubmit={onSubmit}
        className="overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line lg:col-span-8"
      >
        {/* Direction switch: decides which fields and services apply */}
        <div className="grid grid-cols-3 bg-charcoal" role="radiogroup" aria-label="Shipment direction">
          {(
            [
              ["export", "Export", "From India"],
              ["import", "Import", "Into India"],
              ["domestic", "Domestic", "Within India"],
            ] as const
          ).map(([v, t, s]) => (
            <label
              key={v}
              className={`relative cursor-pointer px-3 py-4 text-center transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-4 has-[:focus-visible]:outline-white sm:px-6 sm:text-left ${
                d.direction === v ? "bg-white text-charcoal" : "text-white/75 hover:text-white"
              }`}
            >
              <input
                type="radio"
                name="direction"
                value={v}
                checked={d.direction === v}
                onChange={() => setDirection(v)}
                className="sr-only"
              />
              {d.direction === v && <span className="absolute inset-x-0 top-0 h-[3px] bg-brand" />}
              <span className="block font-display text-[0.98rem] font-semibold">{t}</span>
              <span className={`block text-[0.75rem] ${d.direction === v ? "text-ink-3" : "text-white/50"}`}>{s}</span>
            </label>
          ))}
        </div>

        <Box code="01" title="Your details" note="Mobile number is required so that we can call you.">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className={lbl}>
                Full name
              </label>
              <input {...errProps("name")} className={field} autoComplete="name" value={d.name} onChange={(e) => set("name", e.target.value)} />
              <Err id={`${id}-name-err`} msg={errors.name} />
            </div>
            <div>
              <label htmlFor={`${id}-company`} className={lbl}>
                Company <span className="font-normal text-ink-3">(optional)</span>
              </label>
              <input id={`${id}-company`} className={field} autoComplete="organization" value={d.company} onChange={(e) => set("company", e.target.value)} />
            </div>
            <div>
              <label htmlFor={`${id}-email`} className={lbl}>
                Email
              </label>
              <input {...errProps("email")} type="email" className={field} autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value)} />
              <Err id={`${id}-email-err`} msg={errors.email} />
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className={lbl}>
                Mobile number <span className="text-brand" aria-hidden="true">*</span>
              </label>
              <input
                {...errProps("phone")}
                type="tel"
                inputMode="tel"
                placeholder="10-digit mobile"
                required
                aria-required="true"
                className={field}
                autoComplete="tel"
                value={d.phone}
                onChange={(e) => set("phone", cleanMobileInput(e.target.value))}
              />
              <Err id={`${id}-phone-err`} msg={errors.phone} />
            </div>
          </div>
        </Box>

        <Box code="02" title="Route">
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-brand uppercase sm:col-span-2 -mb-2">Pickup</p>
            <div>
              <label htmlFor={`${id}-originCity`} className={lbl}>
                City
              </label>
              {d.direction === "import" ? (
                <input
                  {...errProps("originCity")}
                  className={field}
                  placeholder="e.g. Dubai"
                  value={d.originCity}
                  onChange={(e) => set("originCity", e.target.value)}
                />
              ) : (
                <OriginCity
                  id={`${id}-originCity`}
                  className={field}
                  value={d.originCity}
                  onChange={(v) => set("originCity", v)}
                  invalid={!!errors.originCity}
                  describedBy={errors.originCity ? `${id}-originCity-err` : undefined}
                />
              )}
              <Err id={`${id}-originCity-err`} msg={errors.originCity} />
            </div>
            <div>
              <label htmlFor={`${id}-originCountry`} className={lbl}>
                Country
              </label>
              {d.direction === "import" ? (
                <CountrySelect
                  id={`${id}-originCountry`}
                  value={d.originCountry}
                  onChange={(v) => set("originCountry", v)}
                  invalid={!!errors.originCountry}
                  describedBy={errors.originCountry ? `${id}-originCountry-err` : undefined}
                />
              ) : (
                <input id={`${id}-originCountry`} className={`${field} text-ink-2`} value="India" readOnly />
              )}
              <Err id={`${id}-originCountry-err`} msg={errors.originCountry} />
            </div>

            <p className="mt-2 -mb-2 text-[0.72rem] font-semibold tracking-[0.14em] text-brand uppercase sm:col-span-2">Delivery</p>
            <div>
              <label htmlFor={`${id}-destCity`} className={lbl}>
                City {d.direction === "export" && <span className="font-normal text-ink-3">(if known)</span>}
              </label>
              <input
                {...errProps("destCity")}
                className={field}
                placeholder={d.direction === "export" ? "e.g. Toronto" : "e.g. Pune"}
                value={d.destCity}
                onChange={(e) => set("destCity", e.target.value)}
              />
              <Err id={`${id}-destCity-err`} msg={errors.destCity} />
            </div>
            <div>
              <label htmlFor={`${id}-destCountry`} className={lbl}>
                Country
              </label>
              {d.direction === "export" ? (
                <CountrySelect
                  id={`${id}-destCountry`}
                  value={d.destCountry}
                  onChange={(v) => set("destCountry", v)}
                  invalid={!!errors.destCountry}
                  describedBy={errors.destCountry ? `${id}-destCountry-err` : undefined}
                />
              ) : (
                <input id={`${id}-destCountry`} className={`${field} text-ink-2`} value="India" readOnly />
              )}
              <Err id={`${id}-destCountry-err`} msg={errors.destCountry} />
            </div>
          </div>
        </Box>

        <Box code="03" title="Service">
          <div
            role="radiogroup"
            aria-label="Service"
            aria-describedby={errors.mode ? `${id}-mode-err` : undefined}
            id={`${id}-mode`}
            tabIndex={-1}
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3"
          >
            {modes.map((m) => {
              const on = d.mode === m.id;
              return (
                <label
                  key={m.id}
                  className={`relative cursor-pointer rounded-[8px] border px-4 py-3.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                    on ? "border-charcoal bg-charcoal text-white" : "border-line hover:border-charcoal/40"
                  }`}
                >
                  <input type="radio" name="mode" value={m.id} checked={on} onChange={() => set("mode", m.id)} className="sr-only" />
                  <span className="block text-[0.93rem] font-semibold">{m.label}</span>
                  <span className={`mt-0.5 block text-[0.78rem] ${on ? "text-white/60" : "text-ink-3"}`}>{m.hint}</span>
                  {on && <span className="absolute top-3 right-3 size-2 rounded-full bg-brand" aria-hidden="true" />}
                </label>
              );
            })}
          </div>
          <Err id={`${id}-mode-err`} msg={errors.mode} />
        </Box>

        <Box code="04" title="Cargo" note="Size is optional, but it helps us give the correct price.">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
            <div className="sm:col-span-3">
              <label htmlFor={`${id}-cargo`} className={lbl}>
                What are you sending?
              </label>
              <select
                {...errProps("cargo")}
                className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%231f2328%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10`}
                value={d.cargo}
                onChange={(e) => set("cargo", e.target.value)}
              >
                <option value="">Select cargo type</option>
                {cargoTypes.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <Err id={`${id}-cargo-err`} msg={errors.cargo} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-weight`} className={lbl}>
                Total weight (kg)
              </label>
              <input
                {...errProps("weight")}
                inputMode="decimal"
                placeholder="e.g. 12.5"
                className={field}
                value={d.weight}
                onChange={(e) => set("weight", e.target.value.replace(/[^0-9.]/g, ""))}
              />
              <Err id={`${id}-weight-err`} msg={errors.weight} />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor={`${id}-pkgs`} className={lbl}>
                Packages
              </label>
              <input
                id={`${id}-pkgs`}
                inputMode="numeric"
                className={field}
                value={d.pkgs}
                onChange={(e) => set("pkgs", e.target.value.replace(/\D/g, "").slice(0, 4))}
              />
            </div>
            <fieldset className="sm:col-span-6">
              <legend className={lbl}>Dimensions per package (cm)</legend>
              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                {(
                  [
                    ["l", "Length"],
                    ["w", "Width"],
                    ["h", "Height"],
                  ] as const
                ).map(([k, t], i) => (
                  <span key={k} className="contents">
                    {i > 0 && (
                      <span className="text-ink-3" aria-hidden="true">
                        ×
                      </span>
                    )}
                    <input
                      aria-label={`${t} in centimetres`}
                      inputMode="decimal"
                      placeholder={t}
                      className={field}
                      value={d[k]}
                      onChange={(e) => set(k, e.target.value.replace(/[^0-9.]/g, ""))}
                    />
                  </span>
                ))}
              </div>
            </fieldset>
          </div>
        </Box>

        <Box code="05" title="Any other details?">
          <label htmlFor={`${id}-notes`} className="sr-only">
            Additional requirements
          </label>
          <textarea
            id={`${id}-notes`}
            rows={4}
            placeholder="Value of goods, delivery date, pickup time, packing, insurance, HS code"
            className={`${field} h-auto py-3 leading-relaxed`}
            value={d.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </Box>

        <div className="flex flex-col gap-4 border-t border-line bg-mist px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="max-w-md text-[0.82rem] leading-relaxed text-ink-3">
            We use these details only to give you a quote. See our{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-charcoal">
              privacy policy
            </Link>
            .
          </p>
          <button
            type="submit"
            disabled={sending}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[7px] bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-70"
          >
            {sending ? "Sending…" : "Submit enquiry"} <ArrowRight width={18} height={18} />
          </button>
        </div>
      </form>

      {/* Live consignment label — fills in as the form is completed */}
      <aside className="lg:col-span-4" aria-label="Shipment summary">
        <div className="lg:sticky lg:top-32">
          <div className="overflow-hidden rounded-[var(--radius-panel)] bg-white shadow-[0_30px_60px_-34px_rgb(31_35_40/0.5)] ring-1 ring-line">
            <div className="flex items-center justify-between bg-brand px-5 py-3 text-white">
              <span className="font-display text-[0.95rem] font-bold tracking-wide">AIRWAYS FIRST</span>
              <span className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase">Enquiry</span>
            </div>
            <div className="grid grid-cols-2 border-b border-dashed border-line">
              <div className="border-r border-line p-4">
                <p className="text-[0.66rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">From</p>
                <p className="mt-1 truncate font-display font-semibold text-charcoal">{d.originCity || "—"}</p>
                <p className="truncate text-[0.8rem] text-ink-2">{d.originCountry || "Country"}</p>
              </div>
              <div className="p-4">
                <p className="text-[0.66rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">To</p>
                <p className="mt-1 truncate font-display font-semibold text-charcoal">{d.destCity || d.destCountry || "—"}</p>
                <p className="truncate text-[0.8rem] text-ink-2">{d.destCity ? d.destCountry || "Country" : "City / country"}</p>
              </div>
            </div>
            <dl className="grid grid-cols-2 text-[0.85rem]">
              {[
                ["Service", modeLabel(d.mode) || "—"],
                ["Cargo", d.cargo || "—"],
                ["Packages", String(calc.pk)],
                ["Actual wt.", calc.actual ? `${fmt(calc.actual)} kg` : "—"],
              ].map(([k, v], i) => (
                <div key={k} className={`border-b border-line p-4 ${i % 2 === 0 ? "border-r" : ""}`}>
                  <dt className="text-[0.66rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">{k}</dt>
                  <dd className="mt-1 truncate font-medium text-charcoal">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="p-4" aria-live="polite">
              {calc.div ? (
                <>
                  <div className="flex items-baseline justify-between">
                    <p className="text-[0.66rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">Volume wt.</p>
                    <p className="font-medium tabular-nums">{calc.vol ? `${fmt(calc.vol)} kg` : "Add dimensions"}</p>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between rounded-[6px] bg-charcoal px-3.5 py-3 text-white">
                    <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-white/70 uppercase">Chargeable wt.</p>
                    <p className="font-display text-[1.25rem] font-semibold tabular-nums">
                      {calc.chargeable ? `${fmt(calc.chargeable)} kg` : "—"}
                    </p>
                  </div>
                  <p className="mt-2.5 text-[0.75rem] leading-relaxed text-ink-3">
                    {calc.volWins
                      ? "Volume weight is higher, so it will be charged. "
                      : ""}
                    L×W×H in cm ÷ {calc.div.toLocaleString("en-IN")}. This is an estimate. Final weight is checked at booking.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-baseline justify-between rounded-[6px] bg-charcoal px-3.5 py-3 text-white">
                    <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-white/70 uppercase">Volume</p>
                    <p className="font-display text-[1.25rem] font-semibold tabular-nums">
                      {calc.cbm ? `${fmt(calc.cbm, 3)} m³` : "—"}
                    </p>
                  </div>
                  <p className="mt-2.5 text-[0.75rem] leading-relaxed text-ink-3">
                    Storage is priced on space, days and handling. Add the size to see the volume.
                  </p>
                </>
              )}
            </div>
            {/* barcode strip */}
            <div className="flex h-10 items-end gap-[2px] overflow-hidden border-t border-line px-4 pb-2" aria-hidden="true">
              {Array.from({ length: 46 }, (_, i) => (
                <span key={i} className="h-full bg-charcoal" style={{ width: [1, 2, 1, 3, 1, 1, 2][i % 7] }} />
              ))}
            </div>
          </div>
          <p className="mt-4 px-1 text-[0.8rem] leading-relaxed text-ink-3">
            The price depends on weight, country, service and type of goods. We confirm it before you book.
          </p>
        </div>
      </aside>
    </div>
  );
}

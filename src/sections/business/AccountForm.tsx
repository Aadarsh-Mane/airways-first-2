"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CountrySelect } from "@/components/forms/CountrySelect";
import { Field, fieldClass, isEmail, labelClass, selectClass } from "@/components/forms/fields";
import { ArrowRight, Check, Close, Mail, Plus, WhatsApp } from "@/components/ui/icons";
import { goodsTypes, natureOfBusiness, paymentOptions, startOptions } from "@/data/business-account";
import { company, services } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";
import { deliverLead } from "@/lib/leads";
import { cleanGstin, companyTypes, indianStates, readGstin } from "@/lib/utils/gstin";
import { cleanMobileInput, mobileError, normaliseMobile } from "@/lib/utils/phone";

type Lane = { id: number; from: string; to: string; city: string; parcels: string; kg: string };
const MAX_LANES = 5;

const start = {
  gstin: "",
  noGst: false,
  company: "",
  type: "",
  nature: "",
  iec: "",
  site: "",
  address: "",
  city: "",
  state: "",
  pin: "",
  otherPickup: false,
  pickup: "",
  name: "",
  role: "",
  phone: "",
  email: "",
  billingEmail: "",
  goods: "",
  payment: paymentOptions[0].id,
  begin: startOptions[1],
  notes: "",
  agree: false,
};
type Data = typeof start;
type Errors = Partial<Record<keyof Data | "services" | "lanes", string>>;

const n = (s: string) => {
  const v = Number(s);
  return Number.isFinite(v) && v > 0 ? v : 0;
};
const fmt = (v: number) => v.toLocaleString("en-IN", { maximumFractionDigits: 1 });

function Part({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line px-5 py-8 sm:px-8">
      <legend className="sr-only">{title}</legend>
      <h3 className="font-display text-[1.2rem] font-semibold text-charcoal">{title}</h3>
      {note && <p className="mt-1 text-[0.9rem] text-ink-2">{note}</p>}
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

/** One real input under fifteen drawn boxes, like the GST box on a paper form. */
function GstinBoxes({ id, value, onChange, disabled, invalid, describedBy }: { id: string; value: string; onChange: (v: string) => void; disabled: boolean; invalid: boolean; describedBy?: string }) {
  const [focus, setFocus] = useState(false);
  const cells = Array.from({ length: 15 }, (_, i) => value[i] ?? "");
  return (
    <div className={`relative ${disabled ? "opacity-40" : ""}`}>
      <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[3px] sm:gap-1.5" aria-hidden="true">
        {cells.map((c, i) => (
          <span
            key={i}
            className={`grid h-11 place-items-center rounded-[4px] font-mono text-[0.95rem] font-semibold sm:h-13 sm:text-[1.25rem] ${
              c ? "bg-white text-charcoal" : "bg-white/12 text-white/40"
            } ${focus && i === Math.min(value.length, 14) ? "ring-2 ring-brand" : ""} ${invalid ? "ring-1 ring-brand" : ""}`}
          >
            {c}
          </span>
        ))}
      </div>
      <input
        id={id}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(cleanGstin(e.target.value))}
        onFocus={(e) => {
          setFocus(true);
          const l = e.target.value.length;
          e.target.setSelectionRange(l, l);
        }}
        onBlur={() => setFocus(false)}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className="absolute inset-0 size-full cursor-text bg-transparent text-[16px] text-transparent caret-transparent outline-none selection:bg-transparent disabled:cursor-not-allowed"
      />
    </div>
  );
}

export function AccountForm() {
  const id = useId();
  const top = useRef<HTMLDivElement>(null);
  const nextLane = useRef(2);
  const [d, setD] = useState<Data>(start);
  const [picked, setPicked] = useState<string[]>([]);
  const [lanes, setLanes] = useState<Lane[]>([{ id: 1, from: "Mumbai", to: "", city: "", parcels: "", kg: "" }]);
  const [errors, setErrors] = useState<Errors>({});
  const [trap, setTrap] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<null | "recorded" | "unsent">(null);

  const clear = (...ks: (keyof Errors)[]) => setErrors((p) => (ks.some((k) => p[k]) ? Object.fromEntries(Object.entries(p).filter(([k]) => !ks.includes(k as keyof Errors))) : p));
  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setD((p) => ({ ...p, [k]: v }));
    clear(k, ...(k === "noGst" ? (["gstin"] as const) : []));
  };
  const gst = readGstin(d.gstin);
  const gstWrong = d.gstin.length === 15 && !gst.valid;

  const setGstin = (v: string) => {
    const r = readGstin(v);
    setD((p) => ({ ...p, gstin: v, ...(r.valid ? { state: r.state ?? p.state, type: r.type ?? p.type } : {}) }));
    clear("gstin", ...(r.valid ? (["state", "type"] as const) : []));
  };
  const setLane = (laneId: number, patch: Partial<Lane>) => {
    setLanes((ls) => ls.map((l) => (l.id === laneId ? { ...l, ...patch } : l)));
    clear("lanes");
  };

  const usedLanes = lanes.filter((l) => l.from.trim() && l.to);
  const place = (l: Lane) => (l.to === "India" && l.city.trim() ? l.city.trim() : l.to);
  const totalParcels = usedLanes.reduce((s, l) => s + n(l.parcels), 0);
  const totalKg = usedLanes.reduce((s, l) => s + n(l.parcels) * n(l.kg), 0);
  const most = Math.max(1, ...usedLanes.map((l) => n(l.parcels)));

  const validate = (): Errors => {
    const e: Errors = {};
    if (!d.noGst && !gst.valid)
      e.gstin = d.gstin.length === 15 ? "This GST number does not look correct. Please check it once." : "Enter the 15-character GST number, or tick the box below.";
    if (d.company.trim().length < 2) e.company = "Enter the company name.";
    if (!d.type) e.type = "Select the type of company.";
    if (!d.nature) e.nature = "Select what your company does.";
    if (d.iec && !/^[A-Z0-9]{10}$/.test(d.iec)) e.iec = "IEC has 10 characters.";
    if (d.address.trim().length < 5) e.address = "Enter the address.";
    if (!d.city.trim()) e.city = "Enter the city.";
    if (!d.state) e.state = "Select the state.";
    if (!/^[1-9]\d{5}$/.test(d.pin)) e.pin = "Enter the 6-digit PIN code.";
    if (d.otherPickup && d.pickup.trim().length < 5) e.pickup = "Enter the pickup address.";
    if (d.name.trim().length < 2) e.name = "Enter the contact person's name.";
    const m = mobileError(d.phone);
    if (m) e.phone = m;
    if (!isEmail(d.email)) e.email = "Enter a valid email address.";
    if (d.billingEmail.trim() && !isEmail(d.billingEmail)) e.billingEmail = "Enter a valid email address.";
    if (!picked.length) e.services = "Select at least one service.";
    if (!d.goods) e.goods = "Select what you send.";
    if (!usedLanes.some((l) => n(l.parcels))) e.lanes = "Add at least one route with the number of shipments in a month.";
    else if (usedLanes.some((l) => l.to === "India" && !l.city.trim())) e.lanes = "Enter the delivery city for routes within India.";
    if (!d.agree) e.agree = "Please tick this box to continue.";
    return e;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (sending) return;
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    const phone = normaliseMobile(d.phone) ?? d.phone;
    setD((p) => ({ ...p, phone }));
    setSending(true);
    const result = await deliverLead("business-account", phone, {
      company: d.company,
      gstin: d.noGst ? "Not registered" : d.gstin,
      companyType: d.type,
      business: d.nature,
      iec: d.iec,
      companySite: d.site,
      billingAddress: fullAddress,
      pickupAddress: d.otherPickup ? d.pickup : "Same as billing",
      contactPerson: d.name,
      designation: d.role,
      email: d.email,
      billingEmail: d.billingEmail,
      services: picked.join(", "),
      goods: d.goods,
      ...Object.fromEntries(usedLanes.map((l, i) => [`route${i + 1}`, laneText(l)])),
      perMonth: totals,
      payment: d.payment,
      startDate: d.begin,
      notes: d.notes,
      website: trap,
    });
    setSending(false);
    setSent(result === "sent" ? "recorded" : "unsent");
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
  };

  const fullAddress = `${d.address.trim()}, ${d.city.trim()}, ${d.state} ${d.pin}`;
  const laneText = (l: Lane) => `${l.from.trim()} to ${place(l)}: ${n(l.parcels) || "?"} a month${n(l.kg) ? `, about ${fmt(n(l.kg))} kg each` : ""}`;
  const totals = `${fmt(totalParcels)} shipments${totalKg ? `, about ${fmt(totalKg)} kg` : ""}`;
  const message = [
    "Hello AIRWAYS FIRST, we want to open a business account.",
    "",
    `Company: ${d.company} (${d.type})`,
    `GST: ${d.noGst ? "Not registered" : d.gstin}`,
    d.iec && `IEC: ${d.iec}`,
    d.site && `Website: ${d.site}`,
    `Business: ${d.nature}`,
    `Address: ${fullAddress}`,
    d.otherPickup && `Pickup address: ${d.pickup.trim()}`,
    "",
    `Contact: ${d.name}${d.role ? `, ${d.role}` : ""}`,
    `Mobile: ${d.phone}`,
    `Email: ${d.email}`,
    d.billingEmail && `Accounts email: ${d.billingEmail}`,
    "",
    `Services: ${picked.join(", ")}`,
    `Goods: ${d.goods}`,
    ...usedLanes.map((l) => `Route: ${laneText(l)}`),
    `Total in a month: ${totals}`,
    `Payment: ${d.payment}`,
    `Start: ${d.begin}`,
    d.notes.trim() && `\nNotes: ${d.notes.trim()}`,
  ]
    .filter((x): x is string => typeof x === "string")
    .filter((x, i, a) => !(x === "" && a[i - 1] === ""))
    .join("\n");

  const props = (k: keyof Errors) => ({
    id: `${id}-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined,
  });
  const text = (k: "company" | "site" | "city" | "name" | "role" | "email" | "billingEmail" | "address" | "pickup", max = 120) => ({
    ...props(k),
    className: fieldClass,
    maxLength: max,
    value: d[k],
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
  });

  if (sent)
    return (
      <div ref={top} className="scroll-mt-32 overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line" aria-live="polite">
        <div className="flex items-center gap-3 bg-charcoal px-6 py-4 text-white sm:px-8">
          <span className="inline-grid size-8 place-items-center rounded-full bg-brand">
            <Check width={18} height={18} />
          </span>
          <p className="font-display font-semibold">{sent === "recorded" ? "Account request received" : "Your request is ready to send"}</p>
        </div>
        <div className="grid grid-cols-1 gap-10 p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <p className="text-[1.05rem] leading-relaxed text-ink-2">
              {sent === "recorded" ? (
                <>
                  Thank you, {d.name.trim()}. We will check the details of <strong className="text-charcoal">{d.company}</strong> and call you on{" "}
                  <strong className="text-charcoal">{d.phone}</strong>.
                </>
              ) : (
                <>We could not send the form from the website. Please send the same details to us on WhatsApp or email.</>
              )}
            </p>
            <p className="mt-4 leading-relaxed text-ink-2">Keep your GST certificate and PAN ready. We will ask for them on the call.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappLink(company.whatsappNumber, message)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-[7px] bg-brand px-6 font-semibold text-white hover:bg-brand-dark">
                <WhatsApp width={18} height={18} /> Send on WhatsApp
              </a>
              <a
                href={`mailto:${company.email}?subject=${encodeURIComponent(`Business account: ${d.company}`)}&body=${encodeURIComponent(message)}`}
                className="inline-flex h-12 items-center gap-2 rounded-[7px] border border-charcoal/25 px-6 font-semibold hover:border-charcoal"
              >
                <Mail width={18} height={18} /> Send by Email
              </a>
            </div>
            <button type="button" onClick={() => setSent(null)} className="mt-5 text-[0.88rem] font-semibold text-ink-2 underline underline-offset-4 hover:text-charcoal">
              Edit the details
            </button>
          </div>
          <dl className="border-t border-line text-[0.94rem]">
            {[
              ["Company", d.company],
              ["GST number", d.noGst ? "Not registered" : d.gstin],
              ["Services", picked.join(", ")],
              ["In a month", totals],
              ["Payment", d.payment],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3">
                <dt className="text-ink-3">{k}</dt>
                <dd className="font-medium break-words text-charcoal">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    );

  return (
    <div ref={top} className="grid scroll-mt-32 grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <form noValidate onSubmit={submit} className="rounded-[var(--radius-panel)] bg-white ring-1 ring-line lg:col-span-8">
        {/* GST number first: it answers two of the later questions */}
        <div className="rounded-t-[var(--radius-panel)] bg-charcoal px-5 py-7 text-white sm:px-8 sm:py-9">
          <label htmlFor={`${id}-gstin`} className="block font-display text-[1.3rem] font-semibold">
            Start with your GST number
          </label>
          <p id={`${id}-gst-help`} className="mt-1 mb-5 text-[0.92rem] text-white/70">
            We read the state and company type from it, so you have less to fill.
          </p>
          <GstinBoxes
            id={`${id}-gstin`}
            value={d.gstin}
            onChange={setGstin}
            disabled={d.noGst}
            invalid={!d.noGst && (gstWrong || !!errors.gstin)}
            describedBy={`${id}-gst-help ${id}-gst-out`}
          />
          <div id={`${id}-gst-out`} aria-live="polite" className="mt-4 min-h-6 text-[0.92rem]">
            {!d.noGst && gst.valid ? (
              <p className="flex items-start gap-2.5 font-medium">
                <Check width={18} height={18} className="mt-0.5 shrink-0 text-brand" /> {gst.state}
                {gst.type ? `, ${gst.type.toLowerCase()}` : ""}
              </p>
            ) : !d.noGst && (gstWrong || errors.gstin) ? (
              <p className="border-l-[3px] border-brand pl-3">{gstWrong ? "This GST number does not look correct. Please check it once." : errors.gstin}</p>
            ) : (
              <p className="text-white/60 tabular-nums">{d.noGst ? "GST number not needed" : `${d.gstin.length} of 15`}</p>
            )}
          </div>
          <label className="mt-3 inline-flex cursor-pointer items-center gap-3 text-[0.92rem]">
            <input type="checkbox" className="size-[18px] accent-[#e31b23]" checked={d.noGst} onChange={(e) => set("noGst", e.target.checked)} />
            We do not have a GST number
          </label>
        </div>

        <Part title="Your company">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id={`${id}-company`} label="Company name" required error={errors.company} className="sm:col-span-2">
              <input {...text("company")} autoComplete="organization" placeholder="As on the GST certificate" />
            </Field>
            <Field id={`${id}-type`} label="Type of company" required error={errors.type}>
              <select {...props("type")} className={selectClass} value={d.type} onChange={(e) => set("type", e.target.value)}>
                <option value="">Select</option>
                {companyTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field id={`${id}-nature`} label="What does your company do?" required error={errors.nature}>
              <select {...props("nature")} className={selectClass} value={d.nature} onChange={(e) => set("nature", e.target.value)}>
                <option value="">Select</option>
                {natureOfBusiness.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field id={`${id}-iec`} label="IEC" hint="if you export or import" error={errors.iec}>
              <input {...props("iec")} className={`${fieldClass} uppercase`} autoComplete="off" value={d.iec} onChange={(e) => set("iec", cleanGstin(e.target.value).slice(0, 10))} />
            </Field>
            <Field id={`${id}-site`} label="Website" hint="optional">
              <input {...text("site")} inputMode="url" autoComplete="url" />
            </Field>
          </div>
        </Part>

        <Part title="Billing and pickup address">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
            <Field id={`${id}-address`} label="Billing address" required error={errors.address} className="sm:col-span-6">
              <input {...text("address", 160)} autoComplete="street-address" placeholder="Office or unit number, building, road, area" />
            </Field>
            <Field id={`${id}-city`} label="City" required error={errors.city} className="sm:col-span-2">
              <input {...text("city", 60)} autoComplete="address-level2" />
            </Field>
            <Field id={`${id}-state`} label="State" required error={errors.state} className="sm:col-span-2">
              <select {...props("state")} className={selectClass} value={d.state} onChange={(e) => set("state", e.target.value)}>
                <option value="">Select</option>
                {indianStates.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field id={`${id}-pin`} label="PIN code" required error={errors.pin} className="sm:col-span-2">
              <input {...props("pin")} className={fieldClass} inputMode="numeric" autoComplete="postal-code" value={d.pin} onChange={(e) => set("pin", e.target.value.replace(/\D/g, "").slice(0, 6))} />
            </Field>
            <label className="inline-flex cursor-pointer items-center gap-3 text-[0.94rem] sm:col-span-6">
              <input type="checkbox" className="size-[18px] accent-[#e31b23]" checked={d.otherPickup} onChange={(e) => set("otherPickup", e.target.checked)} />
              Pickup is from a different address
            </label>
            {d.otherPickup && (
              <Field id={`${id}-pickup`} label="Pickup address" required error={errors.pickup} className="sm:col-span-6">
                <input {...text("pickup", 240)} placeholder="Factory or warehouse address with PIN code" />
              </Field>
            )}
          </div>
        </Part>

        <Part title="Contact person">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id={`${id}-name`} label="Name" required error={errors.name}>
              <input {...text("name", 80)} autoComplete="name" />
            </Field>
            <Field id={`${id}-role`} label="Designation" hint="optional">
              <input {...text("role", 80)} autoComplete="organization-title" placeholder="Owner, purchase, dispatch" />
            </Field>
            <Field id={`${id}-phone`} label="Mobile number" required error={errors.phone}>
              <input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" className={fieldClass} value={d.phone} onChange={(e) => set("phone", cleanMobileInput(e.target.value))} />
            </Field>
            <Field id={`${id}-email`} label="Email" required error={errors.email}>
              <input {...text("email")} type="email" autoComplete="email" />
            </Field>
            <Field id={`${id}-billingEmail`} label="Email for bills" hint="if different" error={errors.billingEmail} className="sm:col-span-2">
              <input {...text("billingEmail")} type="email" autoComplete="off" />
            </Field>
          </div>
        </Part>

        <Part title="What you send in a month" note="A rough number is fine. We use it to work out your rates.">
          <div role="group" aria-labelledby={`${id}-sv`}>
            <p id={`${id}-sv`} className={labelClass}>
              Services you need<span className="text-brand" aria-hidden="true"> *</span>
            </p>
            <div id={`${id}-services`} tabIndex={-1} className="flex flex-wrap gap-2 outline-none">
              {services.map((s) => {
                const on = picked.includes(s.title);
                return (
                  <label
                    key={s.slug}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-[7px] border px-3.5 py-2.5 text-[0.9rem] font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                      on ? "border-charcoal bg-charcoal text-white" : "border-line hover:border-charcoal/40"
                    }`}
                  >
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => {
                        setPicked((p) => (on ? p.filter((x) => x !== s.title) : [...p, s.title]));
                        clear("services");
                      }} />
                    {on && <Check width={15} height={15} />}
                    {s.title}
                  </label>
                );
              })}
            </div>
            {errors.services && <p className="mt-1.5 text-[0.78rem] text-brand">{errors.services}</p>}
          </div>

          <Field id={`${id}-goods`} label="What do you send most?" required error={errors.goods} className="mt-6 sm:max-w-[calc(50%-0.5rem)]">
            <select {...props("goods")} className={selectClass} value={d.goods} onChange={(e) => set("goods", e.target.value)}>
              <option value="">Select</option>
              {goodsTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>

          <div className="mt-7" id={`${id}-lanes`} tabIndex={-1}>
            <p className={labelClass}>
              Your regular routes<span className="text-brand" aria-hidden="true"> *</span>
            </p>
            <ol className="border-t-2 border-charcoal">
              {lanes.map((l, i) => (
                <li key={l.id} className="relative grid grid-cols-2 gap-3 border-b border-line py-4 md:grid-cols-[1fr_1.5fr_0.85fr_0.85fr_2.25rem] md:items-end">
                  <Field id={`${id}-f${l.id}`} label="From city" className="max-md:col-span-2">
                    <input id={`${id}-f${l.id}`} className={fieldClass} maxLength={60} value={l.from} onChange={(e) => setLane(l.id, { from: e.target.value })} />
                  </Field>
                  <Field id={`${id}-t${l.id}`} label="To country" className="max-md:col-span-2">
                    <CountrySelect id={`${id}-t${l.id}`} includeIndia placeholder="Country, or India" value={l.to} onChange={(v) => setLane(l.id, { to: v })} />
                  </Field>
                  <Field id={`${id}-p${l.id}`} label="Per month">
                    <input id={`${id}-p${l.id}`} className={fieldClass} inputMode="numeric" placeholder="e.g. 20" value={l.parcels} onChange={(e) => setLane(l.id, { parcels: e.target.value.replace(/\D/g, "").slice(0, 6) })} />
                  </Field>
                  <Field id={`${id}-k${l.id}`} label="Kg each">
                    <input id={`${id}-k${l.id}`} className={fieldClass} inputMode="decimal" placeholder="e.g. 5" value={l.kg} onChange={(e) => setLane(l.id, { kg: e.target.value.replace(/[^0-9.]/g, "").slice(0, 7) })} />
                  </Field>
                  {l.to === "India" && (
                    <Field id={`${id}-c${l.id}`} label="Delivery city in India" className="max-md:col-span-2 md:order-last md:col-start-2 md:col-end-3">
                      <input id={`${id}-c${l.id}`} className={fieldClass} maxLength={60} placeholder="e.g. Delhi" value={l.city} onChange={(e) => setLane(l.id, { city: e.target.value })} />
                    </Field>
                  )}
                  {lanes.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Remove route ${i + 1}`}
                      onClick={() => setLanes((ls) => ls.filter((x) => x.id !== l.id))}
                      className="inline-flex h-10 items-center gap-1.5 text-[0.85rem] font-semibold text-ink-2 hover:text-brand max-md:col-span-2 md:h-12 md:justify-center"
                    >
                      <Close width={17} height={17} /> <span className="md:hidden">Remove this route</span>
                    </button>
                  )}
                </li>
              ))}
            </ol>
            {errors.lanes && <p className="mt-1.5 text-[0.78rem] text-brand">{errors.lanes}</p>}
            {lanes.length < MAX_LANES && (
              <button
                type="button"
                onClick={() => setLanes((ls) => [...ls, { id: nextLane.current++, from: "Mumbai", to: "", city: "", parcels: "", kg: "" }])}
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-[7px] border border-charcoal/25 px-4 text-[0.9rem] font-semibold hover:border-charcoal"
              >
                <Plus width={17} height={17} /> Add another route
              </button>
            )}
          </div>
        </Part>

        <Part title="Payment and start date">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="How you want to pay">
            {paymentOptions.map((p) => {
              const on = d.payment === p.id;
              return (
                <label
                  key={p.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-[8px] border px-4 py-3.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${on ? "border-charcoal" : "border-line hover:border-charcoal/40"}`}
                >
                  <input type="radio" name={`${id}-pay`} className="mt-1 size-[17px] accent-[#e31b23]" checked={on} onChange={() => set("payment", p.id)} />
                  <span>
                    <span className="block font-semibold">{p.id}</span>
                    <span className="block text-[0.85rem] text-ink-2">{p.note}</span>
                  </span>
                </label>
              );
            })}
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4">
            <Field id={`${id}-begin`} label="When do you want to start?" className="sm:max-w-[calc(50%-0.5rem)]">
              <select id={`${id}-begin`} className={selectClass} value={d.begin} onChange={(e) => set("begin", e.target.value)}>
                {startOptions.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field id={`${id}-notes`} label="Anything else we should know?" hint="optional">
              <textarea id={`${id}-notes`} rows={3} maxLength={1500} placeholder="Pickup time, packing, special handling" className={`${fieldClass} h-auto py-3 leading-relaxed`} value={d.notes} onChange={(e) => set("notes", e.target.value)} />
            </Field>
          </div>
          {/* Hidden field for spam bots */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <input tabIndex={-1} autoComplete="off" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </div>
        </Part>

        <div className="rounded-b-[var(--radius-panel)] border-t border-line bg-mist px-5 py-6 sm:px-8">
          <label className="flex cursor-pointer items-start gap-3 text-[0.92rem] leading-relaxed text-ink-2">
            <input {...props("agree")} type="checkbox" className="mt-1 size-[18px] shrink-0 accent-[#e31b23]" checked={d.agree} onChange={(e) => set("agree", e.target.checked)} />
            <span>
              I can apply on behalf of this company, and I agree to the{" "}
              <Link href="/terms-and-conditions" className="underline underline-offset-2 hover:text-charcoal">
                terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-charcoal">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.agree && <p id={`${id}-agree-err`} className="mt-1.5 text-[0.78rem] text-brand">{errors.agree}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button type="submit" disabled={sending} className="inline-flex h-12 items-center gap-2 rounded-[7px] bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-70">
              {sending ? "Sending…" : "Send account request"} <ArrowRight width={18} height={18} />
            </button>
            {Object.keys(errors).length > 0 && <p role="alert" className="text-[0.88rem] text-brand">Please check the fields marked in red.</p>}
          </div>
        </div>
      </form>

      {/* Monthly shipping sheet: adds up while the routes are filled */}
      <aside className="max-lg:hidden lg:col-span-4" aria-label="Your monthly shipping">
        <div className="lg:sticky lg:top-28">
          <p className="inline-block rounded-t-[8px] bg-brand px-5 py-2.5 text-[0.86rem] font-semibold text-white">Account file</p>
          <div className="rounded-[var(--radius-panel)] rounded-tl-none border-t-[3px] border-brand bg-white shadow-[0_30px_60px_-34px_rgb(31_35_40/0.5)] ring-1 ring-line">
            <div className="border-b border-line p-5">
              <p className="font-display text-[1.2rem] leading-snug font-semibold break-words">{d.company.trim() || "Your company name"}</p>
              <p className="mt-1 font-mono text-[0.86rem] text-ink-2">{d.noGst ? "No GST number" : d.gstin || "GST number"}</p>
              {(d.city || d.state) && <p className="mt-1 text-[0.88rem] text-ink-2">{[d.city.trim(), d.state].filter(Boolean).join(", ")}</p>}
            </div>
            <div className="p-5">
              <p className="text-[0.86rem] font-semibold">Regular routes</p>
              {usedLanes.length ? (
                <ul className="mt-4 space-y-4">
                  {usedLanes.map((l) => (
                    <li key={l.id}>
                      <div className="flex items-baseline justify-between gap-3 text-[0.9rem]">
                        <span className="min-w-0 break-words">
                          {l.from.trim()} to {place(l)}
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums">{n(l.parcels) ? fmt(n(l.parcels)) : ""}</span>
                      </div>
                      <div className="mt-1.5 h-[6px] bg-mist">
                        <div className="h-full origin-left bg-brand transition-[width] duration-300" style={{ width: `${(n(l.parcels) / most) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">Add your routes in the form. They will show here with the monthly total.</p>
              )}
            </div>
            <dl className="grid grid-cols-2 rounded-b-[var(--radius-panel)] bg-charcoal text-white" aria-live="polite">
              <div className="p-5">
                <dt className="text-[0.82rem] text-white/65">Shipments a month</dt>
                <dd className="mt-1 font-display text-[1.6rem] leading-none font-semibold tabular-nums">{fmt(totalParcels)}</dd>
              </div>
              <div className="border-l border-line-dark p-5">
                <dt className="text-[0.82rem] text-white/65">Total weight</dt>
                <dd className="mt-1 font-display text-[1.6rem] leading-none font-semibold tabular-nums">
                  {fmt(totalKg)} <span className="text-[0.95rem]">kg</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </aside>
    </div>
  );
}

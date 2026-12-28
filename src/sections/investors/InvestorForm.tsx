"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Field, fieldClass, isEmail, selectClass } from "@/components/forms/fields";
import { ArrowRight, Check, Mail } from "@/components/ui/icons";
import { investorTopics, investorTypes } from "@/data/investors";
import { company } from "@/data/site";
import { deliverLead } from "@/lib/leads";
import { cleanMobileInput, mobileError, normaliseMobile } from "@/lib/utils/phone";

const start = { name: "", firm: "", type: "", topic: "", phone: "", email: "", city: "", profile: "", message: "", agree: false };
type Data = typeof start;

export function InvestorForm() {
  const id = useId();
  const [d, setD] = useState<Data>(start);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [trap, setTrap] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<null | "recorded" | "unsent">(null);
  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setD((p) => ({ ...p, [k]: v }));
    setErrors((p) => (p[k] ? { ...p, [k]: undefined } : p));
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (sending) return;
    const e: typeof errors = {};
    if (d.name.trim().length < 2) e.name = "Enter your name.";
    if (!d.type) e.type = "Select one.";
    if (!d.topic) e.topic = "Select one.";
    const m = mobileError(d.phone);
    if (m) e.phone = m === "Mobile number is required." ? m : "Enter a valid mobile number. Outside India, start with + and the country code.";
    if (!isEmail(d.email)) e.email = "Enter a valid email address.";
    if (!d.city.trim()) e.city = "Enter your city and country.";
    if (!d.agree) e.agree = "Please tick this box to continue.";
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    const phone = normaliseMobile(d.phone) ?? d.phone;
    setD((p) => ({ ...p, phone }));
    setSending(true);
    const result = await deliverLead("investor", phone, {
      name: d.name,
      company: d.firm,
      investorType: d.type,
      topic: d.topic,
      email: d.email,
      city: d.city,
      profile: d.profile,
      message: d.message,
      website: trap,
    });
    setSending(false);
    setSent(result === "sent" ? "recorded" : "unsent");
  };

  const props = (k: keyof Data) => ({
    id: `${id}-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined,
  });
  const text = (k: "name" | "firm" | "email" | "city" | "profile") => ({
    ...props(k),
    className: fieldClass,
    maxLength: 160,
    value: d[k],
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
  });

  if (sent) {
    const body = [
      `Name: ${d.name}`,
      d.firm && `Company: ${d.firm}`,
      `I am: ${d.type}`,
      `Subject: ${d.topic}`,
      `Mobile: ${d.phone}`,
      `Email: ${d.email}`,
      `City: ${d.city}`,
      d.profile && `Website or LinkedIn: ${d.profile}`,
      d.message.trim() && `\n${d.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    return (
      <div className="rounded-[var(--radius-panel)] bg-white p-7 ring-1 ring-line sm:p-9" aria-live="polite">
        <span className="inline-grid size-10 place-items-center rounded-full bg-brand text-white">
          <Check />
        </span>
        <p className="mt-5 font-display text-[1.35rem] font-semibold">{sent === "recorded" ? "Enquiry received" : "Please send it by email"}</p>
        <p className="mt-3 leading-relaxed text-ink-2">
          {sent === "recorded" ? (
            <>
              Thank you, {d.name.trim()}. We will contact you on <strong className="text-charcoal">{d.phone}</strong> or <strong className="break-all text-charcoal">{d.email}</strong>.
            </>
          ) : (
            "We could not send the form from the website. Please send the same details to us by email."
          )}
        </p>
        <a
          href={`mailto:${company.email}?subject=${encodeURIComponent(`Investor enquiry: ${d.name}`)}&body=${encodeURIComponent(body)}`}
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-[7px] border border-charcoal/25 px-6 font-semibold hover:border-charcoal"
        >
          <Mail width={18} height={18} /> Send by Email
        </a>
        <button type="button" onClick={() => setSent(null)} className="mt-5 block text-[0.88rem] font-semibold text-ink-2 underline underline-offset-4 hover:text-charcoal">
          Edit the details
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="rounded-[var(--radius-panel)] bg-white p-5 ring-1 ring-line sm:p-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Name" required error={errors.name}>
          <input {...text("name")} autoComplete="name" />
        </Field>
        <Field id={`${id}-firm`} label="Company or firm" hint="optional">
          <input {...text("firm")} autoComplete="organization" />
        </Field>
        <Field id={`${id}-type`} label="You are" required error={errors.type}>
          <select {...props("type")} className={selectClass} value={d.type} onChange={(e) => set("type", e.target.value)}>
            <option value="">Select</option>
            {investorTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field id={`${id}-topic`} label="You want to discuss" required error={errors.topic}>
          <select {...props("topic")} className={selectClass} value={d.topic} onChange={(e) => set("topic", e.target.value)}>
            <option value="">Select</option>
            {investorTopics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field id={`${id}-phone`} label="Mobile number" required error={errors.phone}>
          <input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" className={fieldClass} value={d.phone} onChange={(e) => set("phone", cleanMobileInput(e.target.value))} />
        </Field>
        <Field id={`${id}-email`} label="Email" required error={errors.email}>
          <input {...text("email")} type="email" autoComplete="email" />
        </Field>
        <Field id={`${id}-city`} label="City and country" required error={errors.city}>
          <input {...text("city")} />
        </Field>
        <Field id={`${id}-profile`} label="Website or LinkedIn" hint="optional">
          <input {...text("profile")} inputMode="url" />
        </Field>
        <Field id={`${id}-message`} label="Message" hint="optional" className="sm:col-span-2">
          <textarea id={`${id}-message`} rows={4} maxLength={1500} className={`${fieldClass} h-auto py-3 leading-relaxed`} value={d.message} onChange={(e) => set("message", e.target.value)} />
        </Field>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-[0.92rem] leading-relaxed text-ink-2">
        <input {...props("agree")} type="checkbox" className="mt-1 size-[18px] shrink-0 accent-[#e31b23]" checked={d.agree} onChange={(e) => set("agree", e.target.checked)} />
        <span>
          I understand that this is only an enquiry and not an offer of shares. I agree to the{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-charcoal">
            privacy policy
          </Link>
          .
        </span>
      </label>
      {errors.agree && <p id={`${id}-agree-err`} className="mt-1.5 text-[0.78rem] text-brand">{errors.agree}</p>}
      <button type="submit" disabled={sending} className="mt-6 inline-flex h-12 items-center gap-2 rounded-[7px] bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-70">
        {sending ? "Sending…" : "Send enquiry"} <ArrowRight width={18} height={18} />
      </button>
    </form>
  );
}

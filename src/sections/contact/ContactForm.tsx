"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, Check, Mail, WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";

const topics = ["A new shipment or quotation", "Status of a shipment", "Documents or customs", "A business account", "Something else"];

const field =
  "h-12 w-full rounded-[7px] border border-line bg-mist px-3.5 text-[0.95rem] text-charcoal placeholder:text-ink-3 transition-colors focus:border-charcoal focus:bg-white focus:outline-none aria-[invalid=true]:border-brand";
const lbl = "mb-1.5 block text-[0.78rem] font-semibold text-ink-2";

export function ContactForm() {
  const id = useId();
  const [d, setD] = useState({ name: "", phone: "", email: "", topic: topics[0], message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (d.name.trim().length < 2) n.name = "Enter your name.";
    if (d.phone.replace(/\D/g, "").length < 8 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email))
      n.phone = "Give a mobile number or an email so we can reply.";
    if (d.message.trim().length < 5) n.message = "Tell us briefly how we can help.";
    setErr(n);
    if (!Object.keys(n).length) setReady(true);
  };

  const text = `Hello AIRWAYS FIRST,\n\nTopic: ${d.topic}\n\n${d.message.trim()}\n\n— ${d.name}${d.phone ? `, ${d.phone}` : ""}${d.email ? `, ${d.email}` : ""}`;

  if (ready)
    return (
      <div aria-live="polite">
        <div className="flex items-center gap-3">
          <span className="inline-grid size-9 place-items-center rounded-full bg-brand/10 text-brand">
            <Check width={18} height={18} />
          </span>
          <p className="font-display text-[1.1rem] font-semibold">Your message is ready to send</p>
        </div>
        <p className="mt-3 text-[0.94rem] leading-relaxed text-ink-2">Choose how you&apos;d like to send it to our team.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={whatsappLink(company.whatsappNumber, text)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] bg-brand px-5 font-semibold text-white hover:bg-brand-dark"
          >
            <WhatsApp width={18} height={18} /> Send on WhatsApp
          </a>
          <a
            href={`mailto:${company.email}?subject=${encodeURIComponent(d.topic)}&body=${encodeURIComponent(text)}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] border border-charcoal/25 px-5 font-semibold hover:border-charcoal"
          >
            <Mail width={18} height={18} /> Send by Email
          </a>
        </div>
        <button type="button" onClick={() => setReady(false)} className="mt-4 text-[0.86rem] font-semibold text-ink-2 underline underline-offset-4 hover:text-charcoal">
          Edit message
        </button>
      </div>
    );

  return (
    <form noValidate onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-n`} className={lbl}>
          Name
        </label>
        <input id={`${id}-n`} className={field} autoComplete="name" value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} aria-invalid={!!err.name} aria-describedby={err.name ? `${id}-n-e` : undefined} />
        {err.name && <p id={`${id}-n-e`} className="mt-1 text-[0.78rem] text-brand">{err.name}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-p`} className={lbl}>
          Mobile
        </label>
        <input id={`${id}-p`} type="tel" className={field} autoComplete="tel" value={d.phone} onChange={(e) => setD({ ...d, phone: e.target.value })} aria-invalid={!!err.phone} aria-describedby={err.phone ? `${id}-p-e` : undefined} />
      </div>
      <div>
        <label htmlFor={`${id}-e`} className={lbl}>
          Email
        </label>
        <input id={`${id}-e`} type="email" className={field} autoComplete="email" value={d.email} onChange={(e) => setD({ ...d, email: e.target.value })} />
      </div>
      {err.phone && <p id={`${id}-p-e`} className="-mt-2 text-[0.78rem] text-brand sm:col-span-2">{err.phone}</p>}
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-t`} className={lbl}>
          I&apos;m getting in touch about
        </label>
        <select id={`${id}-t`} className={field} value={d.topic} onChange={(e) => setD({ ...d, topic: e.target.value })}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-m`} className={lbl}>
          Message
        </label>
        <textarea id={`${id}-m`} rows={4} className={`${field} h-auto py-3`} value={d.message} onChange={(e) => setD({ ...d, message: e.target.value })} aria-invalid={!!err.message} aria-describedby={err.message ? `${id}-m-e` : undefined} />
        {err.message && <p id={`${id}-m-e`} className="mt-1 text-[0.78rem] text-brand">{err.message}</p>}
      </div>
      <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] bg-brand px-6 font-semibold text-white hover:bg-brand-dark sm:col-span-2 sm:justify-self-start">
        Continue <ArrowRight width={18} height={18} />
      </button>
    </form>
  );
}

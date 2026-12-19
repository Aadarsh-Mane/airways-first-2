import { SectionLabel } from "@/components/ui/Button";
import { Clock, Mail, Phone, Plus, WhatsApp } from "@/components/ui/icons";
import { company, faqs } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist py-20 lg:py-28">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel>FAQ</SectionLabel>
            <h2 id="faq-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
              Questions customers ask before they ship.
            </h2>

            <div className="mt-10 rounded-[var(--radius-panel)] bg-white p-6">
              <p className="font-display text-[1.05rem] font-semibold">Speak to our team</p>
              <ul className="mt-4 space-y-3 text-[0.93rem]">
                <li>
                  <a href={company.phoneHref} className="flex items-center gap-3 text-charcoal hover:text-brand">
                    <Phone width={18} height={18} className="text-brand" /> {company.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, I have a question.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-charcoal hover:text-brand"
                  >
                    <WhatsApp width={18} height={18} className="text-brand" /> Chat on WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-center gap-3 break-all text-charcoal hover:text-brand"
                  >
                    <Mail width={18} height={18} className="shrink-0 text-brand" /> {company.email}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-ink-2">
                  <Clock width={18} height={18} className="text-brand" /> {company.hours}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {faqs.map((f, i) => (
              <details key={f.q} className="group" {...(i === 0 ? { open: true } : {})}>
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-left">
                  <span className="font-display text-[1.05rem] font-semibold text-charcoal sm:text-[1.12rem]">
                    {f.q}
                  </span>
                  <span className="faq-icon mt-0.5 inline-grid size-8 shrink-0 place-items-center rounded-full border border-charcoal/20 text-charcoal transition-transform duration-200 group-open:border-brand group-open:bg-brand group-open:text-white">
                    <Plus width={16} height={16} />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 sm:pr-12 leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

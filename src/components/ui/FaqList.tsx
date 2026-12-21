import { Plus } from "@/components/ui/icons";

/** Native, accessible <details> accordions, styled to match the homepage FAQ. */
export function FaqList({ items, openFirst = true }: { items: { q: string; a: string }[]; openFirst?: boolean }) {
  return (
    <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
      {items.map((f, i) => (
        <details key={f.q} className="group" {...(openFirst && i === 0 ? { open: true } : {})}>
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-left">
            <span className="font-display text-[1.05rem] font-semibold text-charcoal sm:text-[1.1rem]">{f.q}</span>
            <span className="faq-icon mt-0.5 inline-grid size-8 shrink-0 place-items-center rounded-full border border-charcoal/20 text-charcoal transition-transform duration-200 group-open:border-brand group-open:bg-brand group-open:text-white">
              <Plus width={16} height={16} />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-ink-2 sm:pr-12">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

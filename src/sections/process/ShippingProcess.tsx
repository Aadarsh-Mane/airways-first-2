import { SectionLabel } from "@/components/ui/Button";
import { processSteps } from "@/data/site";

export function ShippingProcess() {
  return (
    <section aria-labelledby="process-title" className="bg-white py-20 lg:py-28">
      <div className="wrap">
        <div className="reveal max-w-2xl">
          <SectionLabel>How it works</SectionLabel>
          <h2 id="process-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
            From enquiry to delivery in five steps.
          </h2>
        </div>

        <ol className="reveal relative mt-14 grid grid-cols-1 gap-0 lg:grid-cols-5 lg:gap-6">
          {/* desktop rail */}
          <span className="absolute top-[22px] right-[10%] left-0 hidden h-[2px] bg-line lg:block" aria-hidden="true" />
          {processSteps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0">
              {/* mobile rail */}
              {i < processSteps.length - 1 && (
                <span className="absolute top-12 bottom-0 left-[22px] w-[2px] bg-line lg:hidden" aria-hidden="true" />
              )}
              <span
                className={`relative z-10 inline-grid size-[46px] shrink-0 place-items-center rounded-full border-2 font-display text-[0.95rem] font-semibold ${
                  i === 0 ? "border-brand bg-brand text-white" : "border-charcoal bg-white text-charcoal"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-2 lg:pt-6 lg:pr-4">
                <h3 className="font-display text-[1.08rem] font-semibold text-charcoal">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-2">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import Link from "next/link";
import { PlaneMark, RussiaFlag } from "@/components/ui/RussiaArt";
import { ArrowRight } from "@/components/ui/icons";

const HREF = "/mumbai-to-russia";

const options = [
  { label: "For business", note: "Export cargo, samples, trade documents", href: `${HREF}#business` },
  { label: "For personal use", note: "Parcels, gifts, student documents", href: `${HREF}#personal` },
];

function Track({ tone }: { tone: "red" | "white" }) {
  return (
    <span className="relative block h-[14px] w-9 shrink-0" aria-hidden="true">
      <span
        className={`absolute inset-x-0 top-1/2 border-t-[1.5px] border-dashed ${tone === "red" ? "border-brand/45" : "border-white/55"}`}
      />
      <PlaneMark size={14} className={`rt-plane absolute top-0 ${tone === "red" ? "text-brand" : "text-white"}`} />
    </span>
  );
}

/** Desktop / tablet: an air ticket sitting in the navbar, with business and personal options on hover or focus. */
export function RussiaTicket({ active }: { active: boolean }) {
  return (
    <div className="group/rt relative hidden md:block">
      <Link
        href={HREF}
        aria-current={active ? "page" : undefined}
        aria-label="Mumbai to Russia courier and cargo"
        className="relative flex h-11 items-stretch overflow-hidden rounded-[7px] text-[0.84rem] font-semibold whitespace-nowrap ring-[1.5px] ring-brand transition-shadow ring-inset group-hover/rt:shadow-[0_10px_20px_-12px_rgb(227_27_35/0.8)]"
      >
        <span
          className={`flex items-center gap-2 pr-3.5 pl-3 transition-colors ${
            active ? "bg-brand text-white" : "bg-brand/[0.05] text-charcoal group-hover/rt:bg-brand/10"
          }`}
        >
          Mumbai
          <Track tone={active ? "white" : "red"} />
          Russia
          <RussiaFlag outline={active ? "light" : "dark"} />
        </span>
        {/* tear-off stub */}
        <span className="relative flex items-center border-l-2 border-dashed border-white bg-brand px-2.5 text-white">
          <span className="absolute -top-[5px] -left-[6px] size-2.5 rounded-full bg-white" />
          <span className="absolute -bottom-[5px] -left-[6px] size-2.5 rounded-full bg-white" />
          <ArrowRight width={16} height={16} />
        </span>
      </Link>

      <div className="invisible absolute top-full right-0 z-10 w-[290px] pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within/rt:visible group-focus-within/rt:opacity-100 group-hover/rt:visible group-hover/rt:opacity-100">
        <ul className="overflow-hidden rounded-[10px] bg-white shadow-[0_24px_40px_-20px_rgb(31_35_40/0.45)] ring-1 ring-line">
          {options.map((o) => (
            <li key={o.href} className="border-b border-line last:border-0">
              <Link href={o.href} className="group/o flex items-center justify-between gap-4 px-5 py-4 hover:bg-mist">
                <span>
                  <span className="block font-display text-[0.98rem] font-semibold text-charcoal group-hover/o:text-brand">{o.label}</span>
                  <span className="mt-0.5 block text-[0.82rem] text-ink-2">{o.note}</span>
                </span>
                <ArrowRight width={17} height={17} className="shrink-0 text-brand" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Phones: a red strip that is part of the sticky navbar, so it is visible without opening the menu. */
export function RussiaStrip() {
  return (
    <Link
      href={HREF}
      aria-label="Mumbai to Russia courier and cargo, business and personal"
      className="flex h-10 items-center justify-between bg-brand px-5 text-[0.86rem] font-semibold text-white active:bg-brand-dark md:hidden"
    >
      <span className="flex items-center gap-2.5">
        Mumbai <Track tone="white" /> Russia <RussiaFlag outline="light" />
      </span>
      <span className="flex items-center gap-1.5 text-[0.78rem] font-medium">
        <span className="max-[385px]:hidden">Business &amp; personal</span>
        <span className="min-[386px]:hidden">Details</span> <ArrowRight width={15} height={15} />
      </span>
    </Link>
  );
}

/** Menu drawer and services sheet on phones: full ticket with both options. */
export function RussiaMenuCard({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-panel)] bg-brand text-white ${className}`}>
      <Link href={HREF} className="flex items-center justify-between px-4 pt-4 pb-3.5">
        <span className="flex items-center gap-2.5 font-display text-[1.1rem] font-semibold">
          Mumbai <Track tone="white" /> Russia <RussiaFlag outline="light" className="h-4" />
        </span>
        <ArrowRight width={18} height={18} />
      </Link>
      <span className="absolute top-[46px] -left-2 size-4 rounded-full bg-white" aria-hidden="true" />
      <span className="absolute top-[46px] -right-2 size-4 rounded-full bg-white" aria-hidden="true" />
      <div className="mx-4 border-t-2 border-dashed border-white/50" />
      <div className="grid grid-cols-2">
        {options.map((o) => (
          <Link key={o.href} href={o.href} className="px-4 py-3.5 text-[0.9rem] font-medium underline decoration-white/40 underline-offset-4 active:bg-brand-dark">
            {o.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

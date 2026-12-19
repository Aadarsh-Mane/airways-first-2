import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Tone = "primary" | "outline" | "ghost-light" | "white" | "outline-light";

const tones: Record<Tone, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white",
  "ghost-light": "text-white hover:bg-white/10",
  white: "bg-white text-charcoal hover:bg-mist",
  "outline-light": "border border-white/45 text-white hover:border-white hover:bg-white hover:text-charcoal",
};

export const buttonClass = (tone: Tone = "primary", extra = "") =>
  `inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] px-5 h-12 text-[0.94rem] font-semibold transition-colors duration-200 ${tones[tone]} ${extra}`;

type Props = { tone?: Tone; children: ReactNode; className?: string } & Omit<
  ComponentProps<typeof Link>,
  "className"
>;

export function ButtonLink({ tone = "primary", className = "", children, ...rest }: Props) {
  return (
    <Link className={buttonClass(tone, className)} {...rest}>
      {children}
    </Link>
  );
}

export function SectionLabel({
  index,
  children,
  light = false,
}: {
  index?: string;
  children: ReactNode;
  light?: boolean;
}) {
  // Styled like a cargo tag: a red code cell (section number, or a short barcode) beside the label text.
  return (
    <p
      className={`eyebrow inline-flex items-stretch overflow-hidden rounded-[4px] border ${
        light ? "border-white/25 text-white/85" : "border-charcoal/15 bg-white/60 text-charcoal"
      }`}
    >
      <span className="grid min-w-8 place-items-center bg-brand px-2 text-white tabular-nums" aria-hidden={!index}>
        {index ?? (
          <span className="flex h-3 items-stretch gap-[2px]">
            <span className="w-[2px] bg-white" />
            <span className="w-px bg-white" />
            <span className="w-[3px] bg-white" />
            <span className="w-px bg-white" />
          </span>
        )}
      </span>
      <span className="px-3 py-[0.45rem]">{children}</span>
    </p>
  );
}

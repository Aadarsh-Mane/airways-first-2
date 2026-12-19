import Link from "next/link";

/** The AF monogram — A and F sharing one stem. Drawn on a 48 × 48 grid. */
export function Monogram({ className = "", tone = "white" }: { className?: string; tone?: "white" | "red" }) {
  const fill = tone === "white" ? "#FFFFFF" : "#E31B23";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill={fill}
        fillRule="evenodd"
        d="M18.6 9H41v6H27.6v6.6H38v6H27.6V40h-6.4V31.6h-6.1L12.3 40H5.6L18.6 9Zm2.6 6.9-3.8 9.7h3.8v-9.7Z"
      />
    </svg>
  );
}

/** App-icon style mark: red rounded square with the white monogram. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-grid place-items-center rounded-[9px] bg-brand ${className}`}
      aria-hidden="true"
    >
      <Monogram className="h-[68%] w-[68%]" />
    </span>
  );
}

type Variant = "default" | "on-dark" | "on-red";

export function Logo({ variant = "default", className = "" }: { variant?: Variant; className?: string }) {
  const first = variant === "default" ? "text-charcoal" : "text-white";
  const second = variant === "on-red" ? "text-white" : "text-brand";
  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center gap-3 ${className}`}
      aria-label="AIRWAYS FIRST — Home"
    >
      {variant === "on-red" ? (
        <span className="inline-grid size-10 place-items-center rounded-[9px] bg-white">
          <Monogram tone="red" className="h-[68%] w-[68%]" />
        </span>
      ) : (
        <LogoMark className="size-10" />
      )}
      <span className="font-display text-[1.06rem] leading-none font-bold tracking-[0.02em] whitespace-nowrap">
        <span className={first}>AIRWAYS</span> <span className={second}>FIRST</span>
      </span>
    </Link>
  );
}

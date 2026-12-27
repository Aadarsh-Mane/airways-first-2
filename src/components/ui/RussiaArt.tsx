/** Simple skyline drawings used on the Mumbai to Russia banner and page. Drawn for AIRWAYS FIRST, single colour. */

export function MumbaiSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 220" className={className} fill="currentColor" aria-hidden="true">
      {/* city blocks */}
      <path d="M0 220v-62h26v-22h22v-34h20v40h16v78zM336 220v-86h18v-26h24v44h18v-20h24v88z" opacity=".55" />
      {/* seafront arch with four turrets */}
      <path
        fillRule="evenodd"
        d="M112 220V96h12V74l6-9 6 9v22h26V70l7-11 7 11v-8c4-14 18-23 34-23s30 9 34 23v8l7-11 7 11v26h26V74l6-9 6 9v22h12v124h-26v-66c0-12-7-21-15-25-8 4-15 13-15 25v66h-22v-78c0-19-10-31-20-37-10 6-20 18-20 37v78h-22v-66c0-12-7-21-15-25-8 4-15 13-15 25v66zM112 104v5h196v-5z"
      />
      <path d="M100 212h220v8H100z" />
    </svg>
  );
}

/** Onion dome with its base centred on (x, y). */
const dome = (x: number, y: number, r: number) => {
  const n = (v: number) => (v * r).toFixed(1);
  return (
    `M${x} ${(y - r * 2.9).toFixed(1)}` +
    `c${n(0.12)} ${n(1.1)} ${n(1.25)} ${n(1.05)} ${n(1.25)} ${n(1.95)}` +
    `c0 ${n(0.45)} ${n(-0.25)} ${n(0.75)} ${n(-0.45)} ${n(0.95)}` +
    `h${n(-1.6)}` +
    `c${n(-0.2)} ${n(-0.2)} ${n(-0.45)} ${n(-0.5)} ${n(-0.45)} ${n(-0.95)}` +
    `c0 ${n(-0.9)} ${n(1.13)} ${n(-0.85)} ${n(1.25)} ${n(-1.95)}z`
  );
};

export function MoscowSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 260" className={className} fill="currentColor" aria-hidden="true">
      <path d="M0 260v-58h30v-24h26v-30h22v44h22v68zM430 260v-74h20v-34h26v26h18v-18h26v100z" opacity=".55" />
      {/* clock tower */}
      <path d="M120 260V132h-5v-8h9V92h6l3-12 13-46 13 46 3 12h6v32h9v8h-5v128z" />
      {/* wall */}
      <path d="M96 260v-44h8v-7h8v7h8v-7h8v7h40v-7h8v7h8v-7h8v7h8v-7h8v7h12v44z" />
      {/* tented centre and onion domes */}
      <path d={`M300 28l5 14 22 78h-54l22-78zM270 120h60v140h-60z ${dome(300, 44, 13)}`} />
      <path d={`${dome(244, 128, 19)}M228 128h32v132h-32z`} />
      <path d={`${dome(356, 128, 19)}M340 128h32v132h-32z`} />
      <path d={`${dome(214, 172, 14)}M202 172h24v88h-24z`} />
      <path d={`${dome(386, 172, 14)}M374 172h24v88h-24z`} />
      <path d="M196 214h208v46H196z" />
    </svg>
  );
}

/** Side view aircraft mark for small sizes. */
export function PlaneMark({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-.9-.9-1.6-2-1.6h-5.2L9.6 2.5H7.4l2.5 7.9H5.2L3.4 8H1.8l1 4-1 4h1.6l1.8-2.4h4.7l-2.5 7.9h2.2l5.2-7.9H20c1.1 0 2-.7 2-1.6Z" />
    </svg>
  );
}

/** Flag of Russia (white, blue, red). The thin outline keeps the white and red bands visible on any background. */
export function RussiaFlag({ className = "h-[14px]", outline = "dark" }: { className?: string; outline?: "dark" | "light" }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={`w-auto shrink-0 rounded-[2px] ${outline === "light" ? "ring-[1.5px] ring-white" : "ring-1 ring-charcoal/25"} ${className}`}
      aria-hidden="true"
    >
      <path fill="#fff" d="M0 0h30v6.67H0z" />
      <path fill="#0039a6" d="M0 6.67h30v6.67H0z" />
      <path fill="#d52b1e" d="M0 13.33h30V20H0z" />
    </svg>
  );
}

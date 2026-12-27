import Link from "next/link";

/*
 * Client-approved AIRWAYS FIRST logo (23 Dec 2026), drawn as vectors.
 * The red tile and the wordmark share one coordinate system, so the full
 * lockup always keeps its approved proportions. Do not re-space the letters.
 */
const AF =
  "M133 402L205 276H228L300 402H278L262 374H171L155 402ZM179.6 359H253.4L216.5 294.4ZM317 276H436V291H335V330H432V345H335V402H317Z";
const ARROW = "M168 453.5H415M386 430L416 453.5L386 477";
const AIRWAYS =
  "M572 330L624.5 239H641.5L694 330H677L664.9 309H601.1L589 330ZM607.5 298H658.5L633 253.7ZM724 239H738V330H724ZM778 239H853.8Q881 239 881 259.9V273.1Q881 293 860.1 294L878 330H861L844 294H791.5V330H778ZM791.5 250V283H856.0Q867.5 283 867.5 271.5V261.5Q867.5 250 852.6 250ZM913 239H929L965.5 317L1000 239H1015L1050 317L1083 239H1098L1059 330H1041L1007.5 254L974 330H956ZM1115 330L1167.5 239H1184.5L1237 330H1220L1207.9 309H1144.1L1132 330ZM1150.5 298H1201.5L1176 253.7ZM1263 239H1282L1320.5 280L1359 239H1377L1328 291V330H1314V291ZM1507.5 267.2V260.5Q1507.5 248.5 1493.1 248.5H1437.9Q1423.5 248.5 1423.5 260.5V267.2Q1423.5 278.25 1437.9 278.6L1496.6 279.9Q1523 280.75 1523 303.2V309.0Q1523 333 1496.6 333H1436.4Q1410 333 1410 309.0V299.4H1423.5V309.5Q1423.5 321.5 1437.9 321.5H1495.1Q1509.5 321.5 1509.5 309.5V302.8Q1509.5 291.75 1495.1 291.4L1436.4 290.1Q1410 289.25 1410 266.8V261.0Q1410 237 1436.4 237H1494.6Q1521 237 1521 261.0V267.2Z";
const FIRST =
  "M580 408H630V415H588V431H628V438H588V462H580ZM687 408H694.5V462H687ZM757 408H799.7Q816 408 816 420.5V428.5Q816 440 803.5 441L815 462H805L795 441H765V462H757ZM765 415V434H801.1Q808 434 808 427.1V421.9Q808 415 799.0 415ZM928 424.6V421.0Q928 414 919.6 414H888.4Q880 414 880 421.0V424.5Q880 430.5 888.4 430.8L922.6 432.2Q938 433.0 938 445.5V449.0Q938 463 922.6 463H887.4Q872 463 872 449.0V443.4H880V449.0Q880 456 888.4 456H921.6Q930 456 930 449.0V445.5Q930 439.5 921.6 439.2L887.4 437.8Q872 437.0 872 424.5V421.0Q872 407 887.4 407H920.6Q936 407 936 421.0V424.6ZM994 408H1054V415H1028V462H1020V415H994Z";

/*
 * Bold weight (client request, 28 Dec 2026): each part is thickened with an outline in its own colour,
 * so the approved letter shapes and positions stay the same. Raise or lower these to change the weight.
 */
const BOLD = { af: 7, arrow: 19, airways: 9, first: 6.2 };

function Tile({ tile, ink }: { tile: string; ink: string }) {
  return (
    <>
      <rect x="90" y="130" width="395" height="395" rx="85" className={tile} />
      <g className={ink}>
        <path fill="currentColor" stroke="currentColor" strokeWidth={BOLD.af} fillRule="evenodd" d={AF} />
        <path fill="none" stroke="currentColor" strokeWidth={BOLD.arrow} strokeLinecap="round" strokeLinejoin="round" d={ARROW} />
      </g>
    </>
  );
}

/** Red tile with the AF monogram and arrow. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="90 130 395 395" className={className} aria-hidden="true">
      <Tile tile="fill-brand" ink="text-white" />
    </svg>
  );
}

type Variant = "default" | "on-dark" | "on-red";

/** Full lockup: tile + AIRWAYS FIRST wordmark. Size it by height. */
export function LogoLockup({ variant = "default", className = "" }: { variant?: Variant; className?: string }) {
  return (
    <svg viewBox="90 130 1440 395" className={`w-auto ${className}`} aria-hidden="true">
      <Tile tile={variant === "on-red" ? "fill-white" : "fill-brand"} ink={variant === "on-red" ? "text-brand" : "text-white"} />
      <g className={variant === "default" ? "text-brand" : "text-white"} fill="currentColor" stroke="currentColor" fillRule="evenodd">
        <path strokeWidth={BOLD.airways} d={AIRWAYS} />
        <path strokeWidth={BOLD.first} d={FIRST} />
      </g>
    </svg>
  );
}

export function Logo({ variant = "default", className = "" }: { variant?: Variant; className?: string }) {
  return (
    <Link href="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label="AIRWAYS FIRST, Home">
      <LogoLockup variant={variant} className={variant === "on-dark" ? "h-14" : "h-12 lg:h-[54px]"} />
    </Link>
  );
}

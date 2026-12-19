import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";

export const metadata: Metadata = {
  title: "Track Your Shipment",
  description: "Track your AIRWAYS FIRST shipment with your AWB or tracking number.",
  alternates: { canonical: "/track-shipment" },
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<{ awb?: string }> };

export default async function TrackPage({ searchParams }: Props) {
  const { awb: raw } = await searchParams;
  const awb = raw && /^[A-Za-z0-9-]{6,30}$/.test(raw) ? raw : undefined;
  return (
    <ComingSoon
      eyebrow="Track Shipment"
      title="Track Your Shipment."
      intro="Online tracking is being connected to our carrier systems. Until it is live, our team will share the latest status of your shipment on request."
      planned={[
        "AWB / tracking number search",
        "Live status from the carrier tracking API",
        "Shipment milestones and delivery confirmation",
        "Support contact for exceptions",
      ]}
    >
      {awb && (
        <div className="mt-8 max-w-xl rounded-[var(--radius-panel)] border border-line bg-white p-6">
          <p className="text-[0.78rem] font-semibold tracking-wider text-ink-3 uppercase">AWB number</p>
          <p className="mt-1 font-display text-2xl font-semibold break-all">{awb}</p>
          <p className="mt-3 text-[0.93rem] text-ink-2">
            Send this number to our team and we will reply with the current status.
          </p>
          <a
            href={whatsappLink(company.whatsappNumber, `Hello AIRWAYS FIRST, please share the status of AWB ${awb}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center gap-2 rounded-[7px] bg-charcoal px-5 font-semibold text-white hover:bg-black"
          >
            <WhatsApp width={18} height={18} /> Ask on WhatsApp
          </a>
        </div>
      )}
    </ComingSoon>
  );
}

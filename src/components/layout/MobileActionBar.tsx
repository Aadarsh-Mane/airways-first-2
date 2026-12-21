import Link from "next/link";
import { Phone, WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";

/** Persistent contact actions on small screens. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className="grid grid-cols-[1fr_1fr_1.3fr] gap-2 p-2.5">
        <a
          href={company.phoneHref}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-[7px] border border-line text-[0.88rem] font-semibold text-charcoal"
        >
          <Phone width={17} height={17} className="text-brand" /> Call
        </a>
        <a
          href={whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, I need help with a shipment.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-[7px] border border-line text-[0.88rem] font-semibold text-charcoal"
        >
          <WhatsApp width={17} height={17} className="text-brand" /> WhatsApp
        </a>
        <Link
          href="/request-a-quote"
          className="inline-flex h-11 items-center justify-center rounded-[7px] bg-brand text-[0.88rem] font-semibold text-white"
        >
          Get a Quote
        </Link>
      </div>
    </div>
  );
}

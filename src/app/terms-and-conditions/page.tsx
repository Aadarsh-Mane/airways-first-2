import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Terms & Conditions", "Terms that apply to shipments booked with AIRWAYS FIRST.", "/terms-and-conditions");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Terms & Conditions"
      title="Terms & Conditions"
      intro="Terms that apply to shipments booked with AIRWAYS FIRST."
      planned={["Booking and carriage terms", "Liability and claims", "Prohibited items"]}
    />
  );
}

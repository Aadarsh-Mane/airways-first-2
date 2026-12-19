import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Industries & cargo categories", "The cargo categories we are equipped to move, and how each one is handled.", "/industries");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Industries"
      title="Industries & cargo categories"
      intro="The cargo categories we are equipped to move, and how each one is handled."
      planned={["Cargo categories with handling notes", "Documentation requirements per category", "Dangerous goods guidance", "Industry-specific enquiry form"]}
    />
  );
}

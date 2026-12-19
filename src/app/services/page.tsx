import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Logistics services", "International courier, air and sea freight, import shipments, domestic freight and warehousing.", "/services");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Services"
      title="Logistics services"
      intro="International courier, air and sea freight, import shipments, domestic freight and warehousing."
      planned={["Overview of all ten services", "Guidance on choosing the right mode", "Links to each dedicated service page", "Service-specific enquiry forms"]}
    />
  );
}

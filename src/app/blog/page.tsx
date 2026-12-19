import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Logistics insights", "Articles on international shipping, freight and documentation.", "/blog");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Blog"
      title="Logistics insights"
      intro="Articles on international shipping, freight and documentation."
      planned={["Air freight vs sea freight", "International shipping documents explained", "Import shipment process", "Customs documentation guide"]}
    />
  );
}

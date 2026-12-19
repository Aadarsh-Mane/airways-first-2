import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Shipping destinations", "International courier and freight from India to destinations worldwide.", "/countries");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Countries"
      title="Shipping destinations"
      intro="International courier and freight from India to destinations worldwide."
      planned={["Country directory by region", "Dedicated pages for the USA, UK, Canada and UAE", "Destination-specific documents and restrictions", "Import shipments into India"]}
    />
  );
}

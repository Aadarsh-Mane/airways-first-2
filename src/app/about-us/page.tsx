import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("About AIRWAYS FIRST", "Who we are, how we work and the team behind every shipment.", "/about-us");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="About Us"
      title="About AIRWAYS FIRST"
      intro="Who we are, how we work and the team behind every shipment."
      planned={["Company background and operating approach", "International courier and freight-forwarding capabilities", "Our offices in Mumbai and Dombivli", "Leadership and customer service team"]}
    />
  );
}

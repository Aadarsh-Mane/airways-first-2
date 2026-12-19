import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Request a detailed quotation", "A complete enquiry form for courier, air freight, sea freight, import and domestic shipments.", "/request-a-quote");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Request a Quote"
      title="Request a detailed quotation"
      intro="A complete enquiry form for courier, air freight, sea freight, import and domestic shipments."
      planned={["Contact and company details", "Origin, destination and transportation method", "Cargo type, weight, dimensions and package count", "Submission confirmation from our team"]}
    />
  );
}

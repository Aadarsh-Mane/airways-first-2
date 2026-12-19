import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Shipping documents", "Download the forms and templates needed for international shipments.", "/documents");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Documents"
      title="Shipping documents"
      intro="Download the forms and templates needed for international shipments."
      planned={["Commercial invoice and packing list templates", "Import booking form", "Export value declaration, MSDS and Non-DG declaration", "KYC requirements"]}
    />
  );
}

import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Contact AIRWAYS FIRST", "Reach our Mumbai and Dombivli offices by phone, WhatsApp or email.", "/contact-us");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Contact"
      title="Contact AIRWAYS FIRST"
      intro="Reach our Mumbai and Dombivli offices by phone, WhatsApp or email."
      planned={["Verified office addresses with Google Maps", "Phone, WhatsApp and email", "Office timings", "Business enquiry form"]}
    />
  );
}

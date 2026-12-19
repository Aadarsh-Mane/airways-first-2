import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Privacy Policy", "How AIRWAYS FIRST collects, uses and protects personal information.", "/privacy-policy");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      intro="How AIRWAYS FIRST collects, uses and protects personal information."
      planned={["Information we collect", "How it is used and stored", "Your rights and contact details"]}
    />
  );
}

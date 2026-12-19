import { ComingSoon } from "@/components/layout/ComingSoon";
import { comingSoonMetadata } from "@/lib/seo/metadata";

export const metadata = comingSoonMetadata("Resources & guides", "Practical guidance for shipping internationally from India.", "/resources");

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Resources"
      title="Resources & guides"
      intro="Practical guidance for shipping internationally from India."
      planned={["Shipping guides and checklists", "Prohibited and restricted items", "Packaging guidelines", "Blog articles"]}
    />
  );
}

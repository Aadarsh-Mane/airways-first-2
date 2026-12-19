import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { services } from "@/data/site";
import { comingSoonMetadata } from "@/lib/seo/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? comingSoonMetadata(`${s.title} Services`, s.summary, `/services/${s.slug}`) : {};
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <ComingSoon
      eyebrow={s.title}
      title={s.title}
      intro={s.summary}
      planned={[
        "Detailed service description and use cases",
        "Benefits, process and documentation",
        "Service-specific FAQs",
        "Quotation form for this service",
      ]}
    />
  );
}

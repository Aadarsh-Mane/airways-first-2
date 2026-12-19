import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { destinations } from "@/data/site";
import { comingSoonMetadata } from "@/lib/seo/metadata";

type Params = { params: Promise<{ slug: string }> };
const pages = destinations.filter((d) => d.slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map((d) => ({ slug: d.slug as string }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const d = pages.find((x) => x.slug === slug);
  return d
    ? comingSoonMetadata(
        `Courier to ${d.name} from India`,
        `International courier and freight from India to ${d.name}.`,
        `/countries/${d.slug}`,
      )
    : {};
}

export default async function CountryPage({ params }: Params) {
  const { slug } = await params;
  const d = pages.find((x) => x.slug === slug);
  if (!d) notFound();
  return (
    <ComingSoon
      eyebrow={`Courier to ${d.name}`}
      title={`Courier from India to ${d.name}`}
      intro={`Documents, parcels and commercial shipments from India to ${d.name}, door-to-door or airport-to-airport.`}
      planned={[
        "Services available for this destination",
        "Required documents and restricted items",
        "Typical transit options",
        "Destination-specific FAQs",
      ]}
    />
  );
}

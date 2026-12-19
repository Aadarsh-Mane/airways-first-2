import type { Metadata } from "next";
import { Hero } from "@/sections/hero/Hero";
import { Destinations } from "@/sections/destinations/Destinations";
import { CompanyProfile } from "@/sections/about/CompanyProfile";
import { ServicesIndex } from "@/sections/services/ServicesIndex";
import { AirFreight } from "@/sections/transportation/AirFreight";
import { SeaFreight } from "@/sections/transportation/SeaFreight";
import { DomesticNetwork } from "@/sections/transportation/DomesticNetwork";
import { GlobalNetwork } from "@/sections/global-network/GlobalNetwork";
import { Industries } from "@/sections/industries/Industries";
import { WhyChoose } from "@/sections/why/WhyChoose";
import { ShippingProcess } from "@/sections/process/ShippingProcess";
import { Reviews } from "@/sections/testimonials/Reviews";
import { Faq } from "@/sections/faq/Faq";
import { CorporateCta } from "@/sections/contact/CorporateCta";
import { faqJsonLd, jsonLdScript, organizationJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  title: { absolute: "International Courier & Freight Forwarding from India | AIRWAYS FIRST" },
  description:
    "International courier, air freight, sea freight, import shipments and domestic logistics from Mumbai. Door-to-door delivery to the USA, UK, Canada, UAE and worldwide. Get a quote today.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AIRWAYS FIRST — International Courier & Freight Forwarding",
    description: "Air, sea, road and rail logistics from Mumbai to the world.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd())} />
      <Hero />
      <Destinations />
      <CompanyProfile />
      <ServicesIndex />
      <AirFreight />
      <SeaFreight />
      <DomesticNetwork />
      <GlobalNetwork />
      <Industries />
      <WhyChoose />
      <ShippingProcess />
      <Reviews />
      <Faq />
      <CorporateCta />
    </>
  );
}

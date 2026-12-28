import type { Metadata } from "next";
import { Hero } from "@/sections/hero/Hero";
import { UrgentShipmentBand } from "@/sections/express/ExpressRate";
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
import { shareDefaults } from "@/lib/seo/metadata";
import { faqJsonLd, jsonLdScript, organizationJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  title: { absolute: "International Courier and Cargo Services from India | AIRWAYS FIRST" },
  description:
    "International courier, air freight, sea freight, imports and same day delivery within India. Offices in Mumbai and Dombivli. In business since 2000.",
  alternates: { canonical: "/" },
  openGraph: {
    ...shareDefaults,
    title: "AIRWAYS FIRST | International Courier and Cargo",
    description: "Courier, air, sea, road and rail services from Mumbai. In business since 2000.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd())} />
      <Hero />
      <UrgentShipmentBand />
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

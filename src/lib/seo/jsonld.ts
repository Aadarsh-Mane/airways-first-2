import { company, faqs, offices, services } from "@/data/site";
import { legalEntity } from "@/data/legal";
import { siteUrl } from "./metadata";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: legalEntity.name,
        legalName: legalEntity.name,
        alternateName: company.name,
        brand: { "@type": "Brand", name: company.name },
        foundingDate: legalEntity.incorporatedIso,
        taxID: legalEntity.gstin,
        identifier: [
          { "@type": "PropertyValue", propertyID: "CIN", value: legalEntity.cin },
          { "@type": "PropertyValue", propertyID: "GSTIN", value: legalEntity.gstin },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: legalEntity.registeredOffice.street,
          addressLocality: legalEntity.registeredOffice.locality,
          addressRegion: legalEntity.registeredOffice.region,
          postalCode: legalEntity.registeredOffice.postalCode,
          addressCountry: legalEntity.registeredOffice.country,
        },
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
        description: company.description,
        email: company.email,
        telephone: company.phoneDisplay.replace(/\s/g, ""),
        sameAs: Object.values(company.social),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: company.name,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      ...offices.map((o) => ({
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#office-${o.id}`,
        name: `${company.name} — ${o.city}`,
        parentOrganization: { "@id": `${siteUrl}/#organization` },
        telephone: company.phoneDisplay.replace(/\s/g, ""),
        email: company.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: o.lines.slice(0, 2).join(", "),
          addressLocality: o.city,
          postalCode: o.postalCode,
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
      })),
      {
        "@type": "ItemList",
        name: "Logistics services",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            name: s.title,
            description: s.summary,
            provider: { "@id": `${siteUrl}/#organization` },
            areaServed: "Worldwide",
          },
        })),
      },
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export const jsonLdScript = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export function breadcrumbJsonLd(trail: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${siteUrl}${c.href === "/" ? "/" : c.href}`,
    })),
  };
}

export function faqListJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(s: { title: string; description: string; path: string; areaServed?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.title,
    description: s.description,
    url: `${siteUrl}${s.path}`,
    areaServed: s.areaServed ?? "Worldwide",
    provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: legalEntity.name, url: siteUrl },
  };
}

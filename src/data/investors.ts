/**
 * Content for /investors.
 *
 * The company is a private limited company, so this page must stay an
 * information page. Do not add share prices, amounts to invest, expected
 * returns or any invitation to buy shares without the client's CS / lawyer.
 * Every fact here already appears elsewhere on the site.
 */
import { COUNTRY_COUNT } from "@/data/countries";
import { legalEntity } from "@/data/legal";
import { company, offices, services } from "@/data/site";

export type Fact = { label: string; value: string; mono?: boolean; check: string; href: string };

export const investorFacts: Fact[] = [
  { label: "In business since", value: String(company.foundedYear), check: "Read our history", href: "/about-us" },
  { label: "Private limited company since", value: legalEntity.incorporated, check: "See the certificate", href: "/company-information" },
  { label: "CIN", value: legalEntity.cin, mono: true, check: "Check on mca.gov.in", href: legalEntity.verify.mca },
  { label: "GSTIN", value: legalEntity.gstin, mono: true, check: "Check on gst.gov.in", href: legalEntity.verify.gst },
  { label: "Offices", value: offices.map((o) => o.name.split(",")[0] + (o.id === "mumbai" ? " (Andheri East)" : " (East)")).join(" and "), check: "See maps", href: "/contact-us" },
  { label: "Services", value: `${services.length}, from courier to warehousing`, check: "See all services", href: "/services" },
  { label: "Countries we ship to", value: String(COUNTRY_COUNT), check: "See the list", href: "/countries" },
];

export const earnings = [
  { name: "International courier", customers: "Companies, exporters, students and families", basis: "Weight and country" },
  { name: "Air and sea freight", customers: "Exporters and importers", basis: "Weight or volume, route and type of cargo" },
  { name: "Same day, road and rail", customers: "Companies that send goods within India", basis: "Weight, distance and delivery time" },
  { name: "Warehousing", customers: "Companies that need storage before dispatch", basis: "Space, number of days and handling" },
];

export const investorSteps = [
  { title: "Send the form", text: "Tell us who you are and what you want to discuss." },
  { title: "We call you", text: "Someone from the management will speak to you directly." },
  { title: "Meet at our office", text: "You can visit us in Andheri East or Dombivli." },
  { title: "Company accounts", text: "We share financial details only after both sides sign a confidentiality agreement." },
];

export const investorTypes = ["Individual investor", "Investment firm or fund", "Family office", "Logistics or courier company", "Bank or lender", "Other"];
export const investorTopics = ["Learn about the company", "Investment discussion", "Business partnership", "Loan or working capital", "Other"];

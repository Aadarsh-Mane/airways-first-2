/**
 * Legal entity behind the AIRWAYS FIRST brand.
 *
 * Source: Certificate of Incorporation (MCA, 02 Mar 2024) and GST Registration
 * Certificate REG-06 (02 Apr 2026) supplied by the client (GST copy replaced 28 Dec 2026).
 *
 * Deliberately NOT published: PAN card image, TAN and bank / cheque details.
 * (The PAN is already embedded in the GSTIN, characters 3–12.)
 */

export const legalEntity = {
  name: "Airways International Private Limited",
  shortName: "Airways International Pvt. Ltd.",
  brand: "AIRWAYS FIRST",
  constitution: "Private Limited Company (company limited by shares)",
  act: "Companies Act, 2013",
  cin: "U52292MH2024PTC420505",
  gstin: "27ABACA2753Q1ZB",
  gstState: "Maharashtra",
  gstRegistrationType: "Regular",
  gstEffectiveFrom: "02 April 2026",
  incorporated: "02 March 2024",
  incorporatedIso: "2024-03-02",
  registrar: "Registrar of Companies, Central Registration Centre (MCA)",
  registeredOffice: {
    lines: ["Office No. 403, B-Wing, Navare Plaza", "Near Dombivli Sub Post Office, Dombivli East", "Kalyan, Thane, Maharashtra 421201"],
    street: "Office No. 403, B-Wing, Navare Plaza, Dombivli East",
    locality: "Kalyan",
    district: "Thane",
    region: "Maharashtra",
    postalCode: "421201",
    country: "IN",
  },
  verify: {
    mca: "https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html",
    gst: "https://services.gst.gov.in/services/searchtp",
  },
} as const;

export type LegalDocument = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  reference: string;
  file: string;
  preview: string;
  sizeLabel: string;
};

export const legalDocuments: LegalDocument[] = [
  {
    id: "incorporation",
    title: "Certificate of Incorporation",
    issuer: "Ministry of Corporate Affairs, Government of India",
    issued: legalEntity.incorporated,
    reference: `CIN ${legalEntity.cin}`,
    file: "/legal/certificate-of-incorporation.pdf",
    preview: "/legal/certificate-of-incorporation.webp",
    sizeLabel: "PDF · 71 KB",
  },
  {
    id: "gst",
    title: "GST Registration Certificate (Form GST REG-06)",
    issuer: "Goods and Services Tax, Government of India",
    issued: legalEntity.gstEffectiveFrom,
    reference: `GSTIN ${legalEntity.gstin}`,
    file: "/legal/gst-registration-certificate.pdf",
    preview: "/legal/gst-registration-certificate.webp",
    sizeLabel: "PDF · 26 KB",
  },
];

/** Ownership statement. The client wants it in ONE place only: the last line of the footer. */
export const ownershipLine = `${legalEntity.brand} is a brand owned and operated by ${legalEntity.name}.`;

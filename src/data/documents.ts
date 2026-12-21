/**
 * Shipping documents register for /documents.
 * To offer a download, put the approved file in /public/documents/ and set `file`
 * (e.g. "/documents/commercial-invoice.pdf") and `format`. Until then the page offers
 * the template on request via WhatsApp / email — no placeholder files are linked.
 */

export type DocGroup = "Every shipment" | "Commercial export" | "Imports" | "Hazardous & special cargo";

export type ShippingDoc = {
  id: string;
  name: string;
  group: DocGroup;
  what: string;
  when: string;
  file?: string;
  format?: "PDF" | "DOCX" | "XLSX";
};

export const docGroups: DocGroup[] = ["Every shipment", "Commercial export", "Imports", "Hazardous & special cargo"];

export const documents: ShippingDoc[] = [
  { id: "invoice", name: "Commercial invoice", group: "Every shipment", what: "Describes each item, its quantity, value and origin. Customs uses it to assess duty.", when: "All non-document shipments" },
  { id: "proforma", name: "Proforma invoice", group: "Every shipment", what: "Used in place of a commercial invoice for gifts, samples and personal items with no sale.", when: "Personal shipments and free samples" },
  { id: "packing-list", name: "Packing list", group: "Every shipment", what: "Lists what is in each box, with weights and dimensions.", when: "Multi-piece and commercial shipments" },
  { id: "kyc", name: "KYC documents", group: "Every shipment", what: "Identity and address proof of the sender — Aadhaar, PAN or passport for individuals; GST and IEC for companies.", when: "All international shipments from India" },
  { id: "authority", name: "Authority letter", group: "Every shipment", what: "Authorises us to act on your behalf with customs for the shipment.", when: "Where requested for clearance" },
  { id: "shipping-instructions", name: "Shipping instruction form", group: "Commercial export", what: "Your booking details — shipper, consignee, cargo, mode and special instructions — in one form.", when: "Air and sea freight bookings" },
  { id: "export-value", name: "Export value declaration", group: "Commercial export", what: "Declares the value of goods and how it was determined, for customs valuation.", when: "Commercial exports where required" },
  { id: "coo", name: "Certificate of origin", group: "Commercial export", what: "Certifies the country where goods were made; can reduce duty under trade agreements.", when: "When the buyer or destination asks for it" },
  { id: "import-booking", name: "Import booking form", group: "Imports", what: "Shipper and consignee details, cargo description and pickup address abroad.", when: "When booking an import shipment" },
  { id: "import-kyc", name: "Importer KYC & IEC", group: "Imports", what: "Identity documents of the importer and, for commercial imports, the Importer Exporter Code.", when: "Clearance of imports into India" },
  { id: "msds", name: "MSDS / SDS", group: "Hazardous & special cargo", what: "Material safety data sheet from the manufacturer, describing the product's hazards and handling.", when: "Chemicals, liquids, powders, batteries" },
  { id: "non-dg", name: "Non-DG declaration", group: "Hazardous & special cargo", what: "Confirms that a chemical or similar product is not classified as dangerous goods.", when: "Non-hazardous chemicals and liquids" },
  { id: "dg", name: "Dangerous goods declaration", group: "Hazardous & special cargo", what: "The shipper's declaration of classified dangerous goods, prepared to carrier requirements.", when: "All dangerous goods shipments" },
  { id: "battery", name: "Lithium battery declaration", group: "Hazardous & special cargo", what: "Details of batteries packed with or inside equipment.", when: "Electronics and battery-powered goods" },
];

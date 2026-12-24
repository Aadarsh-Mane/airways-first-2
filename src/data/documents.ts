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
  { id: "invoice", name: "Commercial invoice", group: "Every shipment", what: "List of items with quantity, value and country of origin. Customs uses it to calculate duty.", when: "All shipments except documents" },
  { id: "proforma", name: "Proforma invoice", group: "Every shipment", what: "Used in place of a commercial invoice when there is no sale.", when: "Gifts, personal items and free samples" },
  { id: "packing-list", name: "Packing list", group: "Every shipment", what: "Shows what is in each box, with weight and size.", when: "More than one box, or commercial goods" },
  { id: "kyc", name: "KYC documents", group: "Every shipment", what: "ID and address proof of the sender. Aadhaar, PAN or passport for individuals. GST and IEC for companies.", when: "All international shipments from India" },
  { id: "authority", name: "Authority letter", group: "Every shipment", what: "Allows us to deal with customs on your behalf for the shipment.", when: "When asked for clearance" },
  { id: "shipping-instructions", name: "Shipping instruction form", group: "Commercial export", what: "Your booking details: sender, receiver, cargo, service and any special instructions.", when: "Air and sea freight bookings" },
  { id: "export-value", name: "Export value declaration", group: "Commercial export", what: "States the value of the goods and how it was decided.", when: "Commercial exports, where required" },
  { id: "coo", name: "Certificate of origin", group: "Commercial export", what: "Shows the country where the goods were made. It can reduce duty under some trade agreements.", when: "When the buyer or the country asks for it" },
  { id: "import-booking", name: "Import booking form", group: "Imports", what: "Details of sender and receiver, the cargo and the pickup address abroad.", when: "When you book an import" },
  { id: "import-kyc", name: "Importer KYC & IEC", group: "Imports", what: "ID documents of the importer. Commercial imports also need the Importer Exporter Code.", when: "Customs clearance in India" },
  { id: "msds", name: "MSDS / SDS", group: "Hazardous & special cargo", what: "Safety data sheet from the manufacturer. It shows the hazards and how to handle the product.", when: "Chemicals, liquids, powders, batteries" },
  { id: "non-dg", name: "Non-DG declaration", group: "Hazardous & special cargo", what: "States that a chemical or similar product is not dangerous goods.", when: "Non-hazardous chemicals and liquids" },
  { id: "dg", name: "Dangerous goods declaration", group: "Hazardous & special cargo", what: "The sender's declaration for dangerous goods, in the format the carrier needs.", when: "All dangerous goods" },
  { id: "battery", name: "Lithium battery declaration", group: "Hazardous & special cargo", what: "Details of batteries packed with or inside the item.", when: "Electronics and battery operated items" },
];

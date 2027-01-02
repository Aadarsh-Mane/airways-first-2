/**
 * Content for /business-account.
 * verify: the client should confirm the "with an account" column, the document
 * list and that monthly billing is offered to approved companies.
 */
export const accountCompare = [
  {
    topic: "Company details",
    without: "Given again for every booking",
    with: "Given once, when you open the account",
  },
  {
    topic: "Price",
    without: "Asked for each shipment",
    with: "Rates for the routes you use regularly",
  },
  {
    topic: "GST, IEC and KYC",
    without: "Sent again when needed",
    with: "Kept on file with us",
  },
  {
    topic: "Booking",
    without: "Full enquiry form",
    with: "Call or WhatsApp with the weight and address",
  },
];

export const accountPapers = [
  { name: "GST certificate", when: "If your company is registered for GST" },
  {
    name: "PAN card",
    when: "Of the company, or of the owner for a proprietorship",
  },
  { name: "IEC", when: "If you export or import goods" },
  {
    name: "Address proof",
    when: "If the pickup address is not on the GST certificate",
  },
];

export const natureOfBusiness = [
  "Manufacturer",
  "Exporter or importer",
  "Trader or wholesaler",
  "Online seller",
  "Office or professional service",
  "Freight or courier company",
  "Other",
];

export const goodsTypes = [
  "Documents",
  "Product samples",
  "Garments and textiles",
  "Engineering goods and spare parts",
  "Electronics",
  "Food and spices",
  "Chemicals or dangerous goods",
  "Mixed goods",
  "Other",
];

export const paymentOptions = [
  { id: "Pay for each shipment", note: "Pay at the time of booking" },
  { id: "Monthly bill", note: "Only after our approval" },
];

export const startOptions = [
  "This week",
  "This month",
  "In 1 to 3 months",
  "Only checking rates now",
];
// okwdw
export const accountFaqs = [
  {
    q: "Which companies can open an account?",
    a: "Any company that send or receives parcels, documents or cargo. This includes manufacturers, exporters, importers, traders, online sellers and offices.",
  },
  {
    q: "We do not have a GST number. Can we still apply?",
    a: "Yes. Select “We do not have a GST number” in the form. We will ask for PAN and address proof instead.",
  },
  {
    q: "Do we need an IEC?",
    a: "You need an IEC to export or import goods for business. It is not needed for documents or for shipments within India.",
  },
  {
    q: "Can we pay monthly?",
    a: "Select Monthly bill in the form. We check your company details and monthly shipments first, and then confirm the payment terms with you.",
  },
  {
    q: "We have an urgent shipment today. Should we wait for the account?",
    a: "No. Call us or fill the quote form and we will book it as a normal shipment. The account can be opened separately.",
  },
];

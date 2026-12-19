/**
 * AIRWAYS FIRST — business content.
 *
 * Every fact below was carried over from the existing business website
 * (airwaysindia.in) and MUST be re-confirmed with the client before going live
 * under the new brand. Items marked `verify` are the most important to check.
 * See README.md → "Content to verify".
 */

export const company = {
  name: "AIRWAYS FIRST",
  shortName: "Airways First",
  tagline: "International Courier & Freight Forwarding",
  description:
    "AIRWAYS FIRST is a Mumbai-based international courier and freight-forwarding company offering international courier, air freight, sea freight, import shipments, domestic road and rail freight, same-day delivery and warehousing.",
  url: "https://www.airwaysfirst.com", // verify: final production domain
  phoneDisplay: "+91 98209 50235", // verify
  phoneHref: "tel:+919820950235",
  whatsappNumber: "919820950235", // verify
  email: "india@airwaysindia.in", // verify: new-brand email address
  hours: "Mon – Sat, 10:00 – 19:00", // verify: office timings
  social: {
    instagram: "https://www.instagram.com/airwaysipl/", // verify: new-brand handles
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
  },
  reviews: {
    // verify: current count & rating before publishing
    rating: "Excellent",
    count: 174,
    source: "Google",
    url: "https://www.google.com/search?q=Airways+International+Dombivli+reviews",
  },
  importCountries: 220, // verify
} as const;

export type Office = {
  id: string;
  name: string;
  lines: string[];
  city: string;
  postalCode: string;
  mapUrl: string;
};

export const offices: Office[] = [
  {
    id: "mumbai",
    name: "Mumbai — Andheri East",
    lines: [
      "Shop No. 1-B, Ground Floor, Antu Singh Chawl",
      "Opp. Kanara Jewellers, Sahar Road",
      "Andheri East, Mumbai 400069",
    ],
    city: "Mumbai",
    postalCode: "400069",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Sahar+Road+Andheri+East+Mumbai+400069",
  },
  {
    id: "dombivli",
    name: "Dombivli — Thane District",
    lines: [
      "403, 4th Floor, B-Wing, Navare Plaza",
      "Ramnagar, near Dombivli Station",
      "Dombivli East 421201",
    ],
    city: "Dombivli",
    postalCode: "421201",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Navare+Plaza+Ramnagar+Dombivli+East+421201",
  },
];

export type ServiceGroup = "International Courier" | "Freight" | "Domestic" | "Additional";

export type Service = {
  slug: string;
  title: string;
  group: ServiceGroup;
  summary: string;
};

export const services: Service[] = [
  {
    slug: "international-courier",
    title: "International Courier",
    group: "International Courier",
    summary:
      "Documents and parcels from India to destinations worldwide, with the service level matched to weight, value and urgency.",
  },
  {
    slug: "door-to-door-courier",
    title: "Door-to-Door Delivery",
    group: "International Courier",
    summary:
      "Collection from your home or office and delivery to the recipient's address — one booking, one point of contact.",
  },
  {
    slug: "air-freight",
    title: "Air Freight",
    group: "Freight",
    summary:
      "Air cargo for commercial and time-sensitive consignments, coordinated from booking to arrival.",
  },
  {
    slug: "sea-freight",
    title: "Sea Freight",
    group: "Freight",
    summary:
      "Ocean freight for heavier and high-volume export and import cargo, with documentation support.",
  },
  {
    slug: "airport-to-airport",
    title: "Airport-to-Airport",
    group: "Freight",
    summary:
      "Cargo moved between origin and destination airports for customers who manage their own pickup and final delivery.",
  },
  {
    slug: "road-freight",
    title: "Road Freight",
    group: "Domestic",
    summary:
      "Truck transportation for domestic cargo between cities, industrial areas and warehouses across India.",
  },
  {
    slug: "railway-freight",
    title: "Railway Freight",
    group: "Domestic",
    summary:
      "Rail-based transportation for longer domestic routes where cost efficiency matters more than speed.",
  },
  {
    slug: "same-day-delivery",
    title: "Same-Day Delivery",
    group: "Domestic",
    summary:
      "Urgent documents and parcels delivered within the same day, pan-India, where the route allows.",
  },
  {
    slug: "import-shipment",
    title: "Import Shipment",
    group: "Additional",
    summary:
      "Inbound shipments into India from overseas suppliers, family and partners, handled through to delivery.",
  },
  {
    slug: "warehousing",
    title: "Warehousing",
    group: "Additional",
    summary:
      "Secure storage for cargo awaiting dispatch, consolidation or onward domestic delivery.",
  },
];

export const serviceGroups: ServiceGroup[] = [
  "International Courier",
  "Freight",
  "Domestic",
  "Additional",
];

export type Destination = {
  code: string;
  name: string;
  slug?: string; // a dedicated landing page is planned for these
  region: "North America" | "Europe" | "Middle East" | "Asia Pacific" | "Africa";
  /** Position on the world map, in % of width / height */
  map: { x: number; y: number };
  label?: "left" | "right" | "below";
};

export const destinations: Destination[] = [
  { code: "US", name: "United States", slug: "usa", region: "North America", map: { x: 28.61, y: 29.18 } },
  { code: "CA", name: "Canada", slug: "canada", region: "North America", map: { x: 27.94, y: 25.6 }, label: "left" },
  { code: "GB", name: "United Kingdom", slug: "uk", region: "Europe", map: { x: 49.97, y: 19.78 }, label: "left" },
  { code: "DE", name: "Germany", region: "Europe", map: { x: 52.42, y: 20.82 } },
  { code: "AE", name: "United Arab Emirates", slug: "uae", region: "Middle East", map: { x: 65.36, y: 39.4 } },
  { code: "SA", name: "Saudi Arabia", region: "Middle East", map: { x: 62.97, y: 39.78 }, label: "left" },
  { code: "SG", name: "Singapore", region: "Asia Pacific", map: { x: 78.83, y: 57.2 } },
  { code: "MY", name: "Malaysia", region: "Asia Pacific", map: { x: 78.25, y: 55.9 }, label: "left" },
  { code: "LK", name: "Sri Lanka", region: "Asia Pacific", map: { x: 72.19, y: 53.06 }, label: "left" },
  { code: "AU", name: "Australia", region: "Asia Pacific", map: { x: 92, y: 83.51 }, label: "left" },
  { code: "NZ", name: "New Zealand", region: "Asia Pacific", map: { x: 98.56, y: 85.67 }, label: "below" },
  { code: "KE", name: "Kenya", region: "Africa", map: { x: 60.22, y: 59.18 }, label: "left" },
];

export const origin = { name: "Mumbai", code: "BOM", map: { x: 70.24, y: 43.97 } };

export const featuredDestinations = ["US", "GB", "CA", "AE", "AU", "DE", "SG", "NZ"];

export const industries = [
  { title: "Engineering Goods", note: "Machined parts, tools, components and assemblies." },
  { title: "Chemicals", note: "Shipped with the required MSDS and declarations." },
  {
    title: "Dangerous Goods",
    note: "Subject to classification, approved packaging and DG declaration.",
  },
  { title: "Textiles & Garments", note: "Fabric rolls, readymade garments and samples." },
  { title: "Iron & Steel", note: "Heavy and bulk consignments moved by sea, road or rail." },
  { title: "Oil & Petroleum Products", note: "Moved in line with carrier and regulatory requirements." },
  { title: "Foodstuffs", note: "Packaged food, spices and agricultural produce." },
  { title: "Automobile & Parts", note: "Automobile accessories, spares and mechanical equipment." },
];

export const differentiators = [
  {
    title: "Every mode under one desk",
    text: "Courier, air, sea, road and rail are arranged by the same team, so the mode is chosen for your shipment — not for our convenience.",
  },
  {
    title: "International reach from India",
    text: "Documents, parcels and cargo to major destinations worldwide, and import shipments brought into India.",
  },
  {
    title: "Documentation assistance",
    text: "Guidance on invoices, packing lists, declarations and KYC so shipments are not held up at customs.",
  },
  {
    title: "Freight planned around your cargo",
    text: "Weight, dimensions, value and deadline decide the route — we explain the options before you book.",
  },
  {
    title: "A person to speak to",
    text: "Reach our offices in Mumbai and Dombivli by phone, WhatsApp or email for updates on your shipment.",
  },
  {
    title: "Domestic onward delivery",
    text: "Same-day, road and rail services connect international shipments with destinations across India.",
  },
];

export const processSteps = [
  { title: "Share shipment details", text: "Tell us the origin, destination, weight, dimensions and contents." },
  { title: "Receive a quotation", text: "We recommend the right service and confirm the price and transit." },
  { title: "Booking & documentation", text: "Confirm the booking and complete invoices, declarations and KYC." },
  { title: "Pickup & transportation", text: "Your shipment is collected and moved by air, sea, road or rail." },
  { title: "Tracking & delivery", text: "Follow progress with your AWB number until it is delivered." },
];

export const faqs = [
  {
    q: "Which countries can I send a courier to from India?",
    a: "We send documents and parcels to most countries, including the USA, UK, Canada, UAE, Australia, Germany, Singapore and New Zealand. Share the destination city and postcode and our team will confirm service availability, transit options and the documents required.",
  },
  {
    q: "Do you offer door-to-door international delivery?",
    a: "Yes. We can collect from your home or office and deliver to the recipient's address. For commercial cargo, we can also arrange airport-to-airport or port-to-port movement if you manage pickup and delivery yourself.",
  },
  {
    q: "Should I choose air freight or sea freight?",
    a: "Air freight suits urgent, high-value or lighter consignments. Sea freight is usually more economical for heavy or high-volume cargo where transit time is less critical. We recommend a mode once we know the weight, dimensions, value and deadline.",
  },
  {
    q: "Can you handle import shipments into India?",
    a: "Yes. We coordinate inbound shipments from overseas suppliers, partners and family members, and arrange onward delivery within India.",
  },
  {
    q: "How do I track my shipment?",
    a: "Enter your AWB or tracking number on the Track Shipment page. You can also call or WhatsApp our team with the AWB number for an update.",
  },
  {
    q: "Which documents are required for an international shipment?",
    a: "Typically a commercial or proforma invoice, a packing list and KYC documents of the sender. Some goods — such as chemicals or dangerous goods — need additional declarations like an MSDS. We tell you exactly what is required when we quote.",
  },
  {
    q: "Do you provide same-day delivery?",
    a: "Yes, for urgent documents and parcels on routes where same-day delivery is possible. Contact us with the pickup and delivery locations to confirm.",
  },
  {
    q: "How do I get a price for my shipment?",
    a: "Use the quote form on this page or contact us by phone or WhatsApp. Pricing depends on destination, actual and volumetric weight, service level and the nature of the goods, so we confirm every quotation individually.",
  },
];

export const countryOptions = [
  "United States", "United Kingdom", "Canada", "United Arab Emirates", "Australia", "Germany",
  "Singapore", "New Zealand", "Saudi Arabia", "Malaysia", "Sri Lanka", "Kenya", "Qatar", "Oman",
  "Kuwait", "Bahrain", "France", "Italy", "Netherlands", "Spain", "Ireland", "Switzerland",
  "Sweden", "Belgium", "Japan", "South Korea", "China", "Hong Kong", "Thailand", "Indonesia",
  "Philippines", "Vietnam", "Nepal", "Bangladesh", "South Africa", "Nigeria", "Tanzania",
  "Uganda", "Mauritius", "Brazil", "Mexico", "Other country",
];

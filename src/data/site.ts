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
    "AIRWAYS FIRST is an international courier and cargo company in Mumbai. We handle international courier, air freight, sea freight, imports, road and rail transport, same day delivery and warehousing.",
  url: "https://www.airwaysfirst.com", // verify: final production domain
  foundedYear: 2000, // Started as Airways Logistics (confirmed by the client, 24 Dec 2026)
  phoneDisplay: "+91 98209 50235", // verify
  phoneHref: "tel:+919820950235",
  whatsappNumber: "919820950235", // verify
  email: "airwaysfirst@gmail.com", // Main email, confirmed by the client 28 Dec 2026. Used everywhere on the site.
  hours: "Mon – Sat, 10:00 – 19:00", // verify: office timings
  social: {
    // Supplied by the client, 23 Dec 2026
    instagram: "https://www.instagram.com/airwaysindia_/",
    linkedin: "https://www.linkedin.com/company/airwaysindia/",
    facebook: "https://www.facebook.com/airwaysindiaa",
    // Added 24 Dec 2026
    whatsappChannel: "https://whatsapp.com/channel/0029VaX3wSq6buMLLmXiZi0M",
    arattai: "https://aratt.ai/@airways_international_pvt_ltd",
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

/** Years in business, counted from 2000. */
export const yearsInBusiness = new Date().getFullYear() - company.foundedYear;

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
    name: "Mumbai, Andheri East",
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
    name: "Dombivli, Thane District",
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
    summary: "Documents and parcels from India to all major countries.",
  },
  {
    slug: "door-to-door-courier",
    title: "Door-to-Door Delivery",
    group: "International Courier",
    summary: "We collect from your home or office and deliver to the receiver's address.",
  },
  {
    slug: "air-freight",
    title: "Air Freight",
    group: "Freight",
    summary: "For commercial cargo that has to reach quickly.",
  },
  {
    slug: "sea-freight",
    title: "Sea Freight",
    group: "Freight",
    summary: "For heavy or large export and import cargo.",
  },
  {
    slug: "airport-to-airport",
    title: "Airport-to-Airport",
    group: "Freight",
    summary: "You drop the cargo at one airport and your receiver collects it at the other.",
  },
  {
    slug: "road-freight",
    title: "Road Freight",
    group: "Domestic",
    summary: "Cargo by truck between cities, factories, ports and warehouses.",
  },
  {
    slug: "railway-freight",
    title: "Railway Freight",
    group: "Domestic",
    summary: "Cargo by train for long distances within India. Slower than air, but costs less.",
  },
  {
    slug: "same-day-delivery",
    title: "Same-Day Delivery",
    group: "Domestic",
    summary: "Urgent documents and parcels in 6-10 hours, PAN India, airport to airport.",
  },
  {
    slug: "import-shipment",
    title: "Import Shipment",
    group: "Additional",
    summary: "We bring shipments into India from your supplier or family abroad.",
  },
  {
    slug: "warehousing",
    title: "Warehousing",
    group: "Additional",
    summary: "Storage for your cargo before dispatch or delivery.",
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
  { title: "Engineering Goods", note: "Machine parts, tools and components." },
  { title: "Chemicals", note: "Sent with MSDS and the required declaration." },
  { title: "Dangerous Goods", note: "Need proper classification, approved packing and a DG declaration." },
  { title: "Textiles & Garments", note: "Fabric rolls, readymade garments and samples." },
  { title: "Iron & Steel", note: "Heavy loads by sea, road or rail." },
  { title: "Oil & Petroleum Products", note: "Subject to carrier approval and safety rules." },
  { title: "Foodstuffs", note: "Packed food, spices and farm products." },
  { title: "Automobile & Parts", note: "Spare parts, accessories and mechanical equipment." },
];

export const differentiators = [
  {
    title: "All services in one place",
    text: "Courier, air, sea, road and rail. You deal with one company for all of them.",
  },
  {
    title: "Export and import",
    text: "We send shipments from India to other countries and bring shipments into India.",
  },
  {
    title: "Help with documents",
    text: "We tell you which invoice, packing list, KYC and declarations are needed before you book.",
  },
  {
    title: "Price before booking",
    text: "Give us the weight, size and destination. We confirm the price and delivery time first.",
  },
  {
    title: "Direct contact",
    text: "Call, WhatsApp or visit our Mumbai and Dombivli offices for any update.",
  },
  {
    title: "Urgent shipments",
    text: "Same day airport to airport service within India for documents and parcels.",
  },
];

export const processSteps = [
  { title: "Send us the details", text: "Pickup city, destination, weight, size and what you are sending." },
  { title: "Get the price", text: "We share the rate, delivery time and documents required." },
  { title: "Confirm the booking", text: "Give us the invoice, KYC and any declaration needed." },
  { title: "We ship it", text: "Your shipment moves by air, sea, road or rail." },
  { title: "Track and receive", text: "Use your AWB number to check the status until delivery." },
];

export const faqs = [
  {
    q: "Which countries do you send courier to?",
    a: "We send documents and parcels to most countries, including the USA, UK, Canada, UAE, Australia, Germany, Singapore and New Zealand. Give us the city and postcode and we will confirm the service.",
  },
  {
    q: "Do you collect from home or office?",
    a: "Yes. For door to door courier we collect from your address and deliver to the receiver's address. For cargo, you can also choose airport to airport or port to port.",
  },
  {
    q: "Air freight or sea freight, which is better?",
    a: "Air is faster and suits urgent or lighter cargo. Sea takes longer but costs less for heavy or large cargo. Tell us the weight, size and delivery date and we will give you the price.",
  },
  {
    q: "Do you handle imports into India?",
    a: "Yes. We arrange pickup from your supplier or family abroad, help with customs documents and deliver within India.",
  },
  {
    q: "How do I track my shipment?",
    a: "Enter your AWB number on the Track Shipment page. You can also send us the AWB number on WhatsApp or call us.",
  },
  {
    q: "Which documents are required?",
    a: "Usually an invoice, a packing list and KYC of the sender. Chemicals and dangerous goods also need an MSDS and a declaration. We confirm the full list with your quote.",
  },
  {
    q: "Do you have same day delivery?",
    a: "Yes. We deliver urgent documents and parcels in 6-10 hours, PAN India. This service is airport to airport only. The shipment must be booked at the airport three hours before the flight.",
  },
  {
    q: "How is the price calculated?",
    a: "By destination, service and weight. We charge on actual weight or volume weight, whichever is higher. Volume weight is length × width × height in cm ÷ 5,000.",
  },
];

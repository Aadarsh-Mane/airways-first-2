/**
 * Long-form content for /services/[slug]. Written from the services listed on the
 * existing business site; confirm details (especially any process or coverage
 * statements) with the client before launch. No prices, transit guarantees or
 * certifications are claimed.
 */

import { expressRate } from "@/data/express-rate";

export type ServicePage = {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** Set `cargo` for ground scenes that must be seen whole, not run off the page edge. */
  image: { src: string; w: number; h: number; alt: string; cargo?: boolean };
  spec: { label: string; value: string }[];
  body: string[];
  includes: { title: string; text: string }[];
  goodFor: string[];
  documents: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const img = {
  courierHero: { src: "/images/courier-hero.webp", w: 883, h: 1048 },
  courier: { src: "/images/courier.webp", w: 883, h: 1048 },
  planeFront: { src: "/images/plane-front.webp", w: 2145, h: 681 },
  sameDayAir: { src: "/images/same-day-air.webp", w: 2200, h: 1120, cargo: true },
  importCargo: { src: "/images/import-cargo.webp", w: 2100, h: 1000, cargo: true },
  criticalCargo: { src: "/images/critical-cargo.webp", w: 2100, h: 1000, cargo: true },
  ship: { src: "/images/ship-red.webp", w: 3000, h: 1473 },
  road: { src: "/images/road.webp", w: 1629, h: 779 },
  rail: { src: "/images/rail.webp", w: 1800, h: 826 },
  warehouse: { src: "/images/warehouse.webp", w: 1500, h: 1500 },
};

const KYC = "KYC of the sender (Aadhaar, PAN or passport. For companies, GST and IEC)";

export const servicePages: ServicePage[] = [
  {
    slug: "international-courier",
    h1: "International Courier Services from India",
    metaTitle: "International Courier Services from India",
    metaDescription:
      "Send documents and parcels from India to the USA, UK, Canada, UAE, Australia and other countries. Pickup, customs documents and AWB tracking.",
    lead: "We send documents, parcels, samples and personal items from India to other countries.",
    image: { ...img.courierHero, alt: "AIRWAYS FIRST courier holding a parcel" },
    spec: [
      { label: "What you can send", value: "Documents, parcels, samples, personal items" },
      { label: "Where", value: "197 countries, subject to carrier service" },
      { label: "Price based on", value: "Weight, destination and service" },
      { label: "Tracking", value: "AWB number given at booking" },
    ],
    body: [
      "Send us the destination, weight and box size. We will give you the price, the delivery time and the list of documents required.",
      "After you confirm, we collect the parcel or you can drop it at our Andheri East or Dombivli office. You get an AWB number to track it.",
    ],
    includes: [
      { title: "Pickup or drop-off", text: "We collect from your address, or you can come to our office." },
      { title: "Packing advice", text: "We tell you how to pack the item and keep the box size down." },
      { title: "Customs documents", text: "We help you with the invoice, KYC and declarations." },
      { title: "Tracking", text: "Track by AWB number, or call or WhatsApp us." },
    ],
    goodFor: ["University and visa documents", "Gifts and parcels for family abroad", "Product samples", "Spare parts and business parcels"],
    documents: ["Commercial or proforma invoice (not needed for documents)", KYC, "Packing list if there is more than one box", "Extra declaration for food, healthcare products, chemicals or batteries"],
    faqs: [
      {
        q: "How is the courier price calculated?",
        a: "We compare the actual weight with the volume weight (length × width × height in cm ÷ 5,000) and charge the higher one. The rate depends on the country and the service you choose.",
      },
      {
        q: "Can I send food or homemade items?",
        a: "Sealed and labelled food is accepted by many countries. Homemade food is often restricted. Tell us what you want to send and we will check before booking.",
      },
      {
        q: "Who pays the customs duty?",
        a: "The receiver usually pays duty and taxes in their country. For some countries the sender can pay in advance. Ask us when you take the quote.",
      },
    ],
    related: ["door-to-door-courier", "air-freight", "import-shipment"],
  },
  {
    slug: "door-to-door-courier",
    h1: "Door-to-Door International Courier",
    metaTitle: "Door-to-Door International Courier from India",
    metaDescription:
      "Door to door courier from India. We collect from your home or office, help with customs documents and deliver to the receiver's address abroad.",
    lead: "We collect the parcel from your address in India and deliver it to the receiver's address abroad.",
    image: { ...img.courier, alt: "Courier carrying a parcel for door-to-door delivery" },
    spec: [
      { label: "Pickup", value: "Home or office" },
      { label: "Delivery", value: "Receiver's address abroad" },
      { label: "What you can send", value: "Documents, parcels and small cargo" },
      { label: "Contact", value: "Same team from pickup to delivery" },
    ],
    body: [
      "You do not have to visit any office. Give us the pickup address and the parcel details. We collect it, prepare the documents with you and send it.",
      "It is useful for families, students and small businesses.",
    ],
    includes: [
      { title: "Pickup", text: "We fix a pickup time with you in advance." },
      { title: "Weighing and labels", text: "We weigh, measure and label the parcel." },
      { title: "Customs documents", text: "We check the invoice and declarations with you." },
      { title: "Delivery", text: "Delivered to the receiver. Proof of delivery on request." },
    ],
    goodFor: ["Parcels to family and friends", "Students moving abroad", "Samples for overseas buyers", "Customers who cannot visit our office"],
    documents: ["Invoice with contents and value", KYC, "Receiver's full address, postcode and phone number"],
    faqs: [
      {
        q: "Do you collect from outside Mumbai?",
        a: "We collect in Mumbai, Navi Mumbai, Thane and Pune. For other cities, send us the address and we will confirm.",
      },
      {
        q: "What does the receiver have to do?",
        a: "The receiver should be available at the address, answer the delivery call and pay duty if customs charges it.",
      },
      {
        q: "Can you pack the parcel for me?",
        a: "Ask us when you book. We can guide you on packing and help with packing material at our office.",
      },
    ],
    related: ["international-courier", "same-day-delivery", "warehousing"],
  },
  {
    slug: "air-freight",
    h1: "Air Freight Services in India",
    metaTitle: "Air Freight Services from India, International Air Cargo",
    metaDescription:
      "Air freight for commercial cargo from Indian airports. We handle the airline booking, air waybill and export documents.",
    lead: "Air cargo for businesses that need goods delivered quickly to another country.",
    image: { ...img.planeFront, alt: "Front view of a cargo aircraft" },
    spec: [
      { label: "What you can send", value: "Commercial cargo, spares, samples, perishables" },
      { label: "From", value: "International airports in India" },
      { label: "Price based on", value: "Chargeable weight (L×W×H ÷ 5,000)" },
      { label: "Document", value: "Air waybill (AWB)" },
    ],
    body: [
      "Air freight costs more than sea freight, but it is much faster. Customers use it for machine parts, samples, seasonal stock and high value goods.",
      "We book the space with the airline, prepare the air waybill and check your export documents. If you need pickup or final delivery, we can add that also.",
    ],
    includes: [
      { title: "Airline booking", text: "We book a flight that suits your date and budget." },
      { title: "Export documents", text: "Air waybill, invoice, packing list and shipping bill." },
      { title: "Airport handling", text: "We hand over the cargo at the airport and follow up on arrival." },
      { title: "Pickup and delivery", text: "Available if you need it." },
    ],
    goodFor: ["Urgent machine parts", "Healthcare and wellness products", "Garments and textile samples", "Electronics and high value goods"],
    documents: ["Commercial invoice and packing list", "Shipping bill and IEC for commercial cargo", "MSDS and DG declaration for chemicals and dangerous goods", "Any licence required for the goods"],
    faqs: [
      {
        q: "When should I use air instead of sea?",
        a: "Use air when the cargo is urgent, light or high in value. For heavy cargo with enough time, sea is cheaper. We can give you both prices.",
      },
      {
        q: "How is chargeable weight calculated for air freight?",
        a: "Length × width × height in cm ÷ 5,000 gives the volume weight. We compare it with the actual weight and charge whichever is higher.",
      },
      {
        q: "Can you send dangerous goods by air?",
        a: "Some items are allowed if they are packed and declared correctly and the airline accepts them. Send us the MSDS and we will check.",
      },
    ],
    related: ["airport-to-airport", "sea-freight", "import-shipment"],
  },
  {
    slug: "sea-freight",
    h1: "Sea Freight Services in India",
    metaTitle: "Sea Freight Services from India, Export and Import Cargo",
    metaDescription:
      "Sea freight for export and import cargo through Indian ports. Shipping line booking, documents and road or rail transport to and from the port.",
    lead: "Sea freight for heavy and large cargo, both export and import.",
    image: { ...img.ship, alt: "Container ship loaded with shipping containers" },
    spec: [
      { label: "What you can send", value: "Export and import cargo" },
      { label: "Through", value: "Indian seaports" },
      { label: "Price based on", value: "Weight, volume or container" },
      { label: "Document", value: "Bill of lading (B/L)" },
    ],
    body: [
      "Sea freight takes longer than air but costs much less for heavy cargo. It works well when you can plan the shipment in advance.",
      "We book with the shipping line, prepare the documents and hand over the cargo at the port. We can also arrange the truck or train between the port and your factory.",
    ],
    includes: [
      { title: "Shipping line booking", text: "We book a sailing that suits your cargo and date." },
      { title: "Documents", text: "Bill of lading, invoice, packing list and shipping bill." },
      { title: "Port work", text: "Handover at the port and follow-up on arrival." },
      { title: "Transport in India", text: "Road or rail between the port and your factory or warehouse." },
    ],
    goodFor: ["Machinery and engineering goods", "Iron, steel and heavy cargo", "Textiles, food and farm products in bulk", "Regular export and import orders"],
    documents: ["Commercial invoice and packing list", "Shipping bill or bill of entry, and IEC", "Certificate of origin if required", "MSDS and DG declaration for hazardous cargo"],
    faqs: [
      {
        q: "Is sea freight cheaper than air freight?",
        a: "For heavy or large cargo, yes. But it takes weeks, while air takes days.",
      },
      {
        q: "Do I need a full container?",
        a: "Tell us the weight and size of your cargo. We will check whether it needs a full container or can share one, and what is available for your port.",
      },
      {
        q: "Can you deliver from the port to our warehouse?",
        a: "Yes. We arrange road or rail transport from the port to your address in India.",
      },
    ],
    related: ["air-freight", "import-shipment", "road-freight"],
  },
  {
    slug: "airport-to-airport",
    h1: "Airport-to-Airport Cargo Services",
    metaTitle: "Airport to Airport Cargo Service from India",
    metaDescription:
      "Airport to airport cargo service within India and to other countries. Urgent shipments within India in 6-10 hours. Book at the airport and collect at the destination airport.",
    lead: "You hand over the cargo at one airport. Your receiver collects it at the destination airport.",
    image: { ...img.criticalCargo, alt: "Air cargo container, flight cases and cartons marked urgent, ready for the flight" },
    spec: [
      { label: "Service", value: "Airport to airport only" },
      { label: "Not included", value: "Pickup from home and final delivery" },
      { label: "Price based on", value: "Chargeable weight (L×W×H ÷ 5,000)" },
      { label: "Within India", value: "6-10 hours, subject to flight" },
    ],
    body: [
      "This service covers the flight and the airport documents. You or your agent bring the cargo to the airport, and the receiver collects it at the other end.",
      "Within India we use it for urgent documents and parcels. For other countries, it suits exporters and importers who already have their own transporter or customs agent.",
    ],
    includes: [
      { title: "Flight booking", text: "We book the cargo on a suitable flight." },
      { title: "Air waybill", text: "We prepare the AWB and airline documents." },
      { title: "Airport handover", text: "We help you hand over the cargo at the airport." },
      { title: "Arrival update", text: "We inform the receiver so they can collect it." },
    ],
    goodFor: ["Urgent documents within India", "Exporters with an agent abroad", "Regular cargo on the same route", "Buyers who collect from the airport"],
    documents: ["Commercial invoice and packing list", "Shipping bill and IEC for exports", "Receiver's name and ID details", "MSDS or DG declaration if required"],
    faqs: [
      {
        q: "What is the difference between airport to airport and door to door?",
        a: "Airport to airport covers only the flight and its documents. Door to door also includes pickup and delivery to the address.",
      },
      {
        q: "Who can collect the shipment within India?",
        a: "The person named in the booking. They must carry their Aadhaar card.",
      },
      {
        q: "Who clears customs in another country?",
        a: "The receiver or their customs agent. We send them the arrival details and documents.",
      },
    ],
    related: ["same-day-delivery", "air-freight", "door-to-door-courier"],
  },
  {
    slug: "import-shipment",
    h1: "Import Shipments into India",
    metaTitle: "Import Shipment Services into India",
    metaDescription:
      "Import shipments into India from your supplier or family abroad. Pickup abroad, customs documents and delivery in India.",
    lead: "We bring shipments into India from your supplier, business partner or family abroad.",
    image: { ...img.importCargo, alt: "Import cargo: pallets of cartons, wooden crates and drums in front of an AIRWAYS FIRST container" },
    spec: [
      { label: "From", value: "Suppliers, partners and family abroad" },
      { label: "Sent by", value: "Courier, air or sea" },
      { label: "In India", value: "Customs documents and delivery" },
      { label: "What you can bring", value: "Documents, parcels and commercial cargo" },
    ],
    body: [
      "Give us the sender's address and contact number. We arrange the pickup abroad and tell you whether courier, air or sea is better for the shipment.",
      "We check the documents needed for Indian customs. After clearance, we deliver to your address or send it further by road or rail.",
    ],
    includes: [
      { title: "Pickup abroad", text: "We arrange collection from your supplier or sender." },
      { title: "Choice of service", text: "Courier, air or sea, based on size and urgency." },
      { title: "Customs documents", text: "We collect and check the papers needed for clearance." },
      { title: "Delivery in India", text: "To your door, or onward by road and rail." },
    ],
    goodFor: ["Raw material and components", "Samples and stock for your business", "Personal parcels from family", "Machines and spare parts"],
    documents: ["Supplier's invoice and packing list", "IEC and GST for commercial imports", "KYC of the importer", "Licence or permit for restricted goods"],
    faqs: [
      {
        q: "Can you collect from my supplier abroad?",
        a: "Yes. Send us the supplier's address, contact number and shipment details. We will confirm the pickup.",
      },
      {
        q: "Do I need an IEC to import?",
        a: "For business imports, usually yes. Personal shipments normally do not need it. We will check for your shipment.",
      },
      {
        q: "Who pays the import duty?",
        a: "The importer in India pays duty and taxes. We tell you which documents to keep ready so that clearance is not delayed.",
      },
    ],
    related: ["international-courier", "sea-freight", "warehousing"],
  },
  {
    slug: "same-day-delivery",
    h1: "Same Day Delivery, PAN India",
    metaTitle: "Same Day Delivery PAN India, 6-10 Hours Airport to Airport",
    metaDescription: `Same day delivery within 6-10 hours PAN India, airport to airport only. Starting rate ${expressRate.price} + GST for 1 kg. Urgent documents and parcels.`,
    lead: "Same day delivery within 6-10 hours PAN India. This service is by air only, airport to airport.",
    image: { ...img.sameDayAir, alt: "AIRWAYS FIRST aircraft with urgent parcels for same day delivery by air" },
    spec: [
      { label: "Starting rate", value: `${expressRate.price} + GST for 1 kg` },
      { label: "Transit time", value: "6-10 hours" },
      { label: "Service", value: "Airport to airport only" },
      { label: "Book before", value: "3 hours before the flight" },
    ],
    body: [
      "Use this service when a document or parcel must reach another city in India today. It goes on the next suitable flight and your receiver collects it at the destination airport.",
      "Call or WhatsApp us with both cities and the weight. We will check the flights and tell you by when you should reach the airport.",
    ],
    includes: [
      { title: "Flight check", text: "We check which flight your shipment can go on." },
      { title: "Airport booking", text: "We book the shipment at the airport in the receiver's name." },
      { title: "Status updates", text: "Call or WhatsApp us to know where it is." },
      { title: "Arrival details", text: "We tell the receiver when and where to collect." },
    ],
    goodFor: ["Tender, legal and bank documents", "Passports and visa papers", "Urgent machine parts", "Samples needed the same day"],
    documents: ["Sender and receiver names with phone numbers", "Aadhaar card of the person collecting", "Description of what you are sending"],
    faqs: [
      {
        q: "Do you deliver to the address on the same day?",
        a: "The same day rate is airport to airport only. The receiver has to collect from the airport.",
      },
      {
        q: "How late can I book?",
        a: "The shipment must be booked at the airport three hours before the flight. Call us early so that we can check the flights.",
      },
      {
        q: "What if my parcel is more than 1 kg?",
        a: "Send us the weight and box size. We will give you the rate for it. We charge on actual or volume weight, whichever is higher.",
      },
    ],
    related: ["airport-to-airport", "road-freight", "international-courier"],
  },
  {
    slug: "road-freight",
    h1: "Road Freight Services in India",
    metaTitle: "Road Freight and Truck Transport Services in India",
    metaDescription:
      "Road transport for cargo across India. Trucks between cities, factories, ports and warehouses.",
    lead: "Cargo by truck between cities, factories, ports and warehouses in India.",
    image: { ...img.road, alt: "AIRWAYS FIRST cargo truck" },
    spec: [
      { label: "What you can send", value: "Cargo of most sizes" },
      { label: "Routes", value: "City to city, port to warehouse" },
      { label: "Price based on", value: "Weight, size, distance and vehicle" },
      { label: "Also connects to", value: "Ports, airports and railway" },
    ],
    body: [
      "Give us the pickup point, delivery point, weight and size. We arrange a suitable vehicle and fix the loading time with you.",
      "We also move export cargo to the port or airport and bring import cargo to your premises.",
    ],
    includes: [
      { title: "Right vehicle", text: "We choose the truck as per weight and size." },
      { title: "Loading time", text: "Pickup is fixed as per your dispatch time." },
      { title: "Updates", text: "We follow up with the driver until delivery." },
      { title: "Port and airport", text: "Transport for your export and import cargo." },
    ],
    goodFor: ["Factory to warehouse", "Port and airport transfers", "Supply to dealers and branches", "Machinery and project cargo"],
    documents: ["Invoice and e-way bill if applicable", "Delivery address and contact number", "Packing list if there are many packages"],
    faqs: [
      {
        q: "Do you take part loads?",
        a: "Send us the weight and size. We will tell you if it can go as a part load or needs a full vehicle.",
      },
      {
        q: "Can you move export cargo to the port?",
        a: "Yes. We can collect from your premises and take it to the port or airport.",
      },
      {
        q: "Who makes the e-way bill?",
        a: "The sender or the receiver makes it as per GST rules. We will tell you what is needed before pickup.",
      },
    ],
    related: ["railway-freight", "warehousing", "same-day-delivery"],
  },
  {
    slug: "railway-freight",
    h1: "Railway Freight Services in India",
    metaTitle: "Railway Freight and Rail Cargo Services in India",
    metaDescription:
      "Rail cargo for long distances within India. Rail booking, documents and road transport at both ends.",
    lead: "Cargo by train for long distances within India.",
    image: { ...img.rail, alt: "Freight train carrying containers" },
    spec: [
      { label: "What you can send", value: "Heavier domestic cargo" },
      { label: "Best for", value: "Long distances" },
      { label: "Price based on", value: "Weight, size and route" },
      { label: "Pickup and delivery", value: "By road" },
    ],
    body: [
      "Rail is usually cheaper than road when the cargo is heavy and the distance is long.",
      "We book the train and arrange the truck at both ends, so you do not have to look for separate transporters.",
    ],
    includes: [
      { title: "Rail booking", text: "We book your cargo on a suitable train." },
      { title: "Road transport", text: "Pickup to the station and delivery from it." },
      { title: "Documents", text: "We check the invoice and consignment papers." },
      { title: "Updates", text: "Call or WhatsApp us for the status." },
    ],
    goodFor: ["Long routes across India", "Heavy industrial goods", "Farm and food products in bulk", "Regular planned dispatch"],
    documents: ["Invoice and e-way bill if applicable", "Receiver's details", "Packing list"],
    faqs: [
      {
        q: "When is rail better than road?",
        a: "For heavy cargo over a long distance, rail usually costs less. For short distances or urgent cargo, road is better.",
      },
      {
        q: "Do you deliver from the railway station?",
        a: "Yes. We arrange road transport from the station to the delivery address.",
      },
      {
        q: "Can rail be used for export or import cargo?",
        a: "Yes. Cargo can go by rail and road between your city and the port.",
      },
    ],
    related: ["road-freight", "sea-freight", "warehousing"],
  },
  {
    slug: "warehousing",
    h1: "Warehousing and Cargo Storage",
    metaTitle: "Warehousing and Cargo Storage Services in India",
    metaDescription:
      "Storage for cargo before dispatch or delivery. We can also arrange courier, air, sea, road or rail transport from the warehouse.",
    lead: "Storage for your cargo before it is dispatched or delivered.",
    image: { ...img.warehouse, alt: "Warehouse with racks and stored cargo" },
    spec: [
      { label: "What we store", value: "Cargo waiting for dispatch or delivery" },
      { label: "Used for", value: "Storage and combining shipments" },
      { label: "Price based on", value: "Space, days and handling" },
      { label: "Transport", value: "Courier, air, sea, road or rail" },
    ],
    body: [
      "You can keep import cargo with us until delivery, or collect goods from different suppliers in one place before export.",
      "When you are ready, we arrange the transport from the warehouse. Tell us the type of goods, the space needed and the number of days.",
    ],
    includes: [
      { title: "Storage", text: "For a few days or longer, as per space available." },
      { title: "Combining shipments", text: "Goods from different suppliers sent as one shipment." },
      { title: "Loading and unloading", text: "We receive, store and dispatch your goods." },
      { title: "Transport", text: "Onward by courier, road, rail, air or sea." },
    ],
    goodFor: ["Import cargo waiting for delivery", "Export goods from many suppliers", "Extra stock", "Project cargo"],
    documents: ["Invoice and packing list of the goods", "Dispatch instructions"],
    faqs: [
      {
        q: "How long can I store my cargo?",
        a: "From a few days to a longer period, depending on space. Tell us the number of days when you enquire.",
      },
      {
        q: "Can you combine goods from different suppliers?",
        a: "Yes. We can receive goods from several suppliers and send them together.",
      },
      {
        q: "Is storage charged separately?",
        a: "Storage is charged on space, days and handling. If you also need transport, we can quote for both together.",
      },
    ],
    related: ["import-shipment", "road-freight", "sea-freight"],
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);

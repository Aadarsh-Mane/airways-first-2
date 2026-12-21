/**
 * Long-form content for /services/[slug]. Written from the services listed on the
 * existing business site; confirm details (especially any process or coverage
 * statements) with the client before launch. No prices, transit guarantees or
 * certifications are claimed.
 */

export type ServicePage = {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  image: { src: string; w: number; h: number; alt: string };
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
  planeRight: { src: "/images/plane-right.webp", w: 2117, h: 672 },
  planeLeft: { src: "/images/plane-left.webp", w: 2145, h: 692 },
  ship: { src: "/images/ship.webp", w: 1749, h: 859 },
  road: { src: "/images/road.webp", w: 1629, h: 779 },
  rail: { src: "/images/rail.webp", w: 1800, h: 826 },
  warehouse: { src: "/images/warehouse.webp", w: 1500, h: 1500 },
};

const KYC = "KYC of the sender (Aadhaar / PAN / passport, or company GST & IEC)";

export const servicePages: ServicePage[] = [
  {
    slug: "international-courier",
    h1: "International Courier Services from India",
    metaTitle: "International Courier Services from India",
    metaDescription:
      "Send documents and parcels from Mumbai to the USA, UK, Canada, UAE, Australia and 190+ countries. Pickup, packing guidance, customs paperwork and AWB tracking.",
    lead: "Documents, parcels, samples and personal shipments from India to almost any country — booked, documented and followed by one team.",
    image: { ...img.courierHero, alt: "AIRWAYS FIRST courier holding a parcel ready for international dispatch" },
    spec: [
      { label: "Ships", value: "Documents, parcels, samples, personal effects" },
      { label: "Coverage", value: "197 countries, subject to carrier availability" },
      { label: "Priced on", value: "Chargeable weight, destination, service level" },
      { label: "Tracking", value: "AWB number issued at booking" },
    ],
    body: [
      "International courier is the fastest practical way to send smaller shipments abroad. We book your shipment with a suitable express carrier, prepare the customs paperwork with you and give you an AWB number to follow it to the door.",
      "The right service depends on what is inside, how much it weighs for its size and how soon it has to arrive. We explain the options before you book, so you are not paying express rates for a shipment that could travel economy — or the other way round.",
    ],
    includes: [
      { title: "Pickup or drop-off", text: "Collection from your home or office, or drop off at our Andheri East or Dombivli office." },
      { title: "Packing guidance", text: "How to pack for the journey, and how to keep volumetric weight under control." },
      { title: "Customs paperwork", text: "Invoice, KYC and any destination-specific declarations prepared with you." },
      { title: "Tracking & updates", text: "AWB tracking, plus a team you can call or WhatsApp until it is delivered." },
    ],
    goodFor: ["Documents and university or visa paperwork", "Gifts and personal parcels to family abroad", "Product samples and small commercial consignments", "Spares and urgent business parcels"],
    documents: ["Commercial or proforma invoice for non-document shipments", KYC, "Packing list for multi-piece shipments", "Extra declarations for food, medicines, chemicals or batteries"],
    faqs: [
      {
        q: "How is the price of an international courier calculated?",
        a: "By the chargeable weight — the higher of the actual weight and the volumetric weight (length × width × height in cm ÷ 5,000) — together with the destination and the service level. Send us the weight and dimensions and we confirm the price before you book.",
      },
      {
        q: "Can I send food, medicines or homemade items abroad?",
        a: "Many destinations accept sealed, packaged food and prescribed medicines with the right paperwork, but rules differ by country and some items are banned outright. Tell us exactly what you want to send and we will confirm what is allowed and what documents are needed.",
      },
      {
        q: "Who pays the customs duty at the destination?",
        a: "Usually the recipient pays any import duty and taxes charged by the destination country. For some destinations, a duty-paid option can be arranged so the recipient pays nothing on delivery — ask when you request your quote.",
      },
    ],
    related: ["door-to-door-courier", "air-freight", "import-shipment"],
  },
  {
    slug: "door-to-door-courier",
    h1: "Door-to-Door International Courier",
    metaTitle: "Door-to-Door International Courier from India",
    metaDescription:
      "Door-to-door courier from your home or office in India to the recipient's address abroad. One booking, pickup, customs paperwork and delivery handled for you.",
    lead: "We collect from your door in India and deliver to the recipient's door abroad. You book once and deal with one team throughout.",
    image: { ...img.courier, alt: "Courier carrying a parcel for door-to-door delivery" },
    spec: [
      { label: "Pickup", value: "Home or office, Mumbai region and beyond" },
      { label: "Delivery", value: "Recipient's address, worldwide" },
      { label: "Ships", value: "Documents, parcels and small cargo" },
      { label: "Contact", value: "One team from pickup to delivery" },
    ],
    body: [
      "Door-to-door courier removes every hand-off from your side of the shipment. We arrange the pickup, prepare the paperwork, book the carrier and stay with the shipment until the recipient signs for it.",
      "It is the simplest choice for families sending parcels abroad, students shipping belongings and businesses sending samples or documents to clients overseas.",
    ],
    includes: [
      { title: "Scheduled pickup", text: "A pickup slot at your address, confirmed in advance." },
      { title: "Weighing & labelling", text: "Shipment weighed, measured and labelled before dispatch." },
      { title: "Customs paperwork", text: "Invoices and declarations prepared and checked with you." },
      { title: "Delivery to the door", text: "Handed to the recipient, with proof of delivery on request." },
    ],
    goodFor: ["Parcels to family and friends overseas", "Students relocating abroad", "Samples for international buyers", "Shipments where you cannot visit an office"],
    documents: ["Invoice describing the contents and their value", KYC, "Recipient's full address, postcode and phone number"],
    faqs: [
      {
        q: "Do you pick up from outside Mumbai?",
        a: "Pickups across Mumbai, Thane and nearby areas are arranged directly. For other cities, contact us with the pickup address and we will confirm what can be arranged.",
      },
      {
        q: "What does the recipient need to do?",
        a: "Be available at the address, keep their phone reachable for the delivery partner, and pay any destination duties if they apply.",
      },
      {
        q: "Can you pack my shipment for me?",
        a: "Ask when you book. We can advise on packing, and help with packing material for shipments brought to our office.",
      },
    ],
    related: ["international-courier", "same-day-delivery", "warehousing"],
  },
  {
    slug: "air-freight",
    h1: "Air Freight Services in India",
    metaTitle: "Air Freight Services from India — International Air Cargo",
    metaDescription:
      "International air freight for commercial and time-sensitive cargo from Indian airports. Booking, air waybill, export documentation and coordination to the destination airport.",
    lead: "Air cargo for commercial consignments that need to move fast — from booking and documentation to arrival at the destination airport.",
    image: { ...img.planeFront, alt: "Front view of a cargo aircraft on the apron" },
    spec: [
      { label: "Ships", value: "Commercial cargo, spares, samples, perishables" },
      { label: "From", value: "Indian international airports" },
      { label: "Priced on", value: "Chargeable weight (L×W×H ÷ 6,000)" },
      { label: "Document", value: "Air waybill (AWB)" },
    ],
    body: [
      "Air freight is the right mode when the deadline matters more than the freight cost — spare parts holding up a production line, seasonal stock, samples for a buyer meeting or high-value goods that should spend as little time in transit as possible.",
      "We book space on scheduled air services, prepare the air waybill and export documentation, and coordinate the handover at origin and arrival at destination. If you need pickup and final delivery, we arrange those too.",
    ],
    includes: [
      { title: "Space booking", text: "Cargo booked on a suitable routing for the deadline and budget." },
      { title: "Export documentation", text: "Air waybill, invoice, packing list and shipping bill coordinated." },
      { title: "Cargo handling", text: "Handover at the origin terminal and coordination on arrival." },
      { title: "Optional pickup & delivery", text: "Add first and last mile, or keep it airport-to-airport." },
    ],
    goodFor: ["Urgent spares and machinery parts", "Pharmaceutical and healthcare products", "Garments, textiles and fashion samples", "Electronics and high-value goods"],
    documents: ["Commercial invoice and packing list", "Shipping bill (export) and IEC for commercial cargo", "MSDS and DG declaration for chemicals and dangerous goods", "Any licence or certificate required for the goods"],
    faqs: [
      {
        q: "When should I choose air freight over sea freight?",
        a: "Choose air when the cargo is urgent, high in value or relatively light for its size. For heavy or bulky cargo without a tight deadline, sea freight usually costs far less. We compare both before you book.",
      },
      {
        q: "How is air freight chargeable weight calculated?",
        a: "Airlines charge the higher of the actual weight and the volumetric weight, which is length × width × height in centimetres ÷ 6,000 per piece. Light, bulky cargo is therefore charged on its volume.",
      },
      {
        q: "Can you ship dangerous goods by air?",
        a: "Some dangerous goods can travel by air when they are correctly classified, packed and declared, and the airline accepts them. Share the MSDS with us and we will confirm whether, and how, the cargo can move.",
      },
    ],
    related: ["airport-to-airport", "sea-freight", "import-shipment"],
  },
  {
    slug: "sea-freight",
    h1: "Sea Freight Services in India",
    metaTitle: "Sea Freight Services from India — Ocean Freight Forwarding",
    metaDescription:
      "Ocean freight forwarding for export and import cargo through Indian ports. Booking, documentation, port coordination and onward transport for heavy and high-volume shipments.",
    lead: "Ocean freight for heavy, bulky and high-volume cargo — the most economical way to move large consignments between India and the world.",
    image: { ...img.ship, alt: "Container vessel loaded with shipping containers at sea" },
    spec: [
      { label: "Ships", value: "Export and import cargo" },
      { label: "Through", value: "Indian seaports" },
      { label: "Priced on", value: "Volume (CBM) or container, plus weight" },
      { label: "Document", value: "Bill of lading (B/L)" },
    ],
    body: [
      "When cargo is heavy or takes up real space, sea freight keeps the cost per kilo far below air. It suits manufacturers, exporters and importers who plan shipments ahead and move goods in volume.",
      "We coordinate the booking with the shipping line, the documentation and the handover at the port, and can connect the shipment with road or rail transport inside India.",
    ],
    includes: [
      { title: "Booking with shipping lines", text: "Space arranged on a sailing that fits the cargo and the schedule." },
      { title: "Documentation", text: "Bill of lading, invoice, packing list and shipping bill coordinated." },
      { title: "Port coordination", text: "Cargo handover at the port of loading and follow-up on arrival." },
      { title: "Inland connection", text: "Road or rail transport between the port and your factory or warehouse." },
    ],
    goodFor: ["Machinery and engineering goods", "Iron, steel and heavy industrial cargo", "Bulk textiles, food and agricultural products", "Regular, planned export and import volumes"],
    documents: ["Commercial invoice and packing list", "Shipping bill or bill of entry, and IEC", "Certificate of origin where required", "MSDS and DG declaration for hazardous cargo"],
    faqs: [
      {
        q: "Is sea freight cheaper than air freight?",
        a: "For heavy and bulky cargo, almost always — often by a wide margin. The trade-off is transit time, which runs to weeks rather than days.",
      },
      {
        q: "Do you handle full and shared container loads?",
        a: "Tell us the volume and weight of your cargo and we will advise whether it should travel in its own container or share one, and confirm what is available on your route.",
      },
      {
        q: "Can you deliver from the port to our warehouse?",
        a: "Yes. We can arrange road or rail transport between the port and your premises within India.",
      },
    ],
    related: ["air-freight", "import-shipment", "road-freight"],
  },
  {
    slug: "airport-to-airport",
    h1: "Airport-to-Airport Cargo Services",
    metaTitle: "Airport-to-Airport Air Cargo from India",
    metaDescription:
      "Airport-to-airport air cargo from India for businesses that manage their own pickup and delivery. Space booking, air waybill and documentation for the airport leg.",
    lead: "Cargo moved between the origin and destination airports, for customers who arrange their own pickup and final delivery.",
    image: { ...img.planeRight, alt: "AIRWAYS FIRST cargo aircraft in flight" },
    spec: [
      { label: "Covers", value: "Origin airport → destination airport" },
      { label: "You handle", value: "Delivery to and collection from the terminal" },
      { label: "Priced on", value: "Chargeable weight (L×W×H ÷ 6,000)" },
      { label: "Best for", value: "Businesses with their own agents" },
    ],
    body: [
      "Airport-to-airport keeps the air leg simple. You or your agent deliver the cargo to the origin terminal, we take care of the booking and paperwork for the flight, and the consignee or their agent collects it at destination.",
      "It is the leaner option for importers and exporters who already have a customs broker or transporter at either end and only need the air movement arranged.",
    ],
    includes: [
      { title: "Flight booking", text: "Space secured on a suitable routing to the destination airport." },
      { title: "Air waybill", text: "AWB and cargo paperwork prepared for the airline." },
      { title: "Terminal handover", text: "Coordination of acceptance at the origin cargo terminal." },
      { title: "Arrival notice", text: "Consignee informed so they can arrange clearance and collection." },
    ],
    goodFor: ["Exporters with a broker at destination", "Consolidators and trade partners", "Repeat consignments on the same lane", "Cargo collected directly by the buyer"],
    documents: ["Commercial invoice and packing list", "Shipping bill and IEC", "Consignee details for the air waybill", "MSDS / DG declaration if applicable"],
    faqs: [
      {
        q: "What is the difference between airport-to-airport and door-to-door?",
        a: "Airport-to-airport covers only the flight leg and its paperwork. Door-to-door also includes pickup, destination clearance coordination and final delivery.",
      },
      {
        q: "Who clears customs at the destination?",
        a: "The consignee or their customs broker, using the arrival notice and documents we provide.",
      },
      {
        q: "Can I switch to door-to-door later?",
        a: "Yes. Ask for pickup or delivery when you request a quote and we will price the shipment both ways.",
      },
    ],
    related: ["air-freight", "door-to-door-courier", "sea-freight"],
  },
  {
    slug: "import-shipment",
    h1: "Import Shipments into India",
    metaTitle: "Import Shipment Services into India",
    metaDescription:
      "Import shipments into India from overseas suppliers, partners and family. Pickup abroad, transport, customs coordination and onward delivery anywhere in India.",
    lead: "Inbound shipments from overseas suppliers, partners and family — collected abroad and brought through to delivery in India.",
    image: { ...img.planeLeft, alt: "Cargo aircraft in red and white livery arriving in India" },
    spec: [
      { label: "From", value: "Overseas suppliers, partners and family" },
      { label: "Modes", value: "Courier, air freight or sea freight" },
      { label: "In India", value: "Customs coordination and onward delivery" },
      { label: "Ships", value: "Documents, parcels and commercial cargo" },
    ],
    body: [
      "Importing is easier when someone in India is managing the shipment from the start. We arrange the pickup with the shipper abroad, choose the mode, and coordinate the paperwork needed for clearance when it lands.",
      "Once cleared, the shipment can be delivered to your door or moved onward by road or rail anywhere in the country.",
    ],
    includes: [
      { title: "Pickup abroad", text: "Collection arranged with your supplier or sender overseas." },
      { title: "Mode selection", text: "Courier, air or sea, depending on size, urgency and value." },
      { title: "Clearance coordination", text: "Documents gathered and checked for clearance in India." },
      { title: "Delivery in India", text: "To your door, or onward by road and rail." },
    ],
    goodFor: ["Raw materials and components from suppliers", "Samples and stock for Indian businesses", "Personal shipments from family abroad", "Equipment and spare parts"],
    documents: ["Supplier's commercial invoice and packing list", "IEC and GST for commercial imports", "KYC of the importer", "Licences or permits for restricted goods"],
    faqs: [
      {
        q: "Can you arrange pickup from my supplier overseas?",
        a: "Yes. Share the supplier's address, contact and the shipment details, and we will arrange collection and confirm the route.",
      },
      {
        q: "Do I need an IEC to import into India?",
        a: "An Importer Exporter Code is generally required for commercial imports. Personal shipments for non-commercial use usually do not need one. We will tell you what applies to your shipment.",
      },
      {
        q: "Who pays the import duty?",
        a: "Import duty and taxes are payable by the importer in India. We can tell you which documents are needed so the duty assessment is not delayed.",
      },
    ],
    related: ["international-courier", "sea-freight", "warehousing"],
  },
  {
    slug: "same-day-delivery",
    h1: "Same-Day Delivery Services",
    metaTitle: "Same-Day Delivery in India for Urgent Documents & Parcels",
    metaDescription:
      "Same-day delivery for urgent documents and parcels on routes where it is possible. Fast pickup and direct delivery, with a team you can call for updates.",
    lead: "Urgent documents and parcels collected and delivered within the same day, on routes where the distance and timing allow.",
    image: { ...img.road, alt: "AIRWAYS FIRST delivery truck on the road" },
    spec: [
      { label: "Ships", value: "Urgent documents and parcels" },
      { label: "Speed", value: "Same day, where the route allows" },
      { label: "Book by", value: "Call or WhatsApp for the fastest pickup" },
      { label: "Updates", value: "Direct line to our desk" },
    ],
    body: [
      "Some shipments cannot wait until tomorrow — signed contracts, tender documents, a spare part for a machine that has stopped, a passport for a visa appointment. Same-day delivery moves them directly from pickup to drop.",
      "Whether a same-day delivery is possible depends on the pickup time, the distance and the route. Call us with both addresses and we confirm immediately.",
    ],
    includes: [
      { title: "Priority pickup", text: "Collected as soon as possible after booking." },
      { title: "Direct movement", text: "Moved straight to the destination, without overnight sorting." },
      { title: "Live updates", text: "Call or WhatsApp our desk for the latest status." },
      { title: "Proof of delivery", text: "Confirmation once it has been handed over." },
    ],
    goodFor: ["Legal, tender and banking documents", "Urgent spare parts", "Passports and visa documents", "Time-critical business parcels"],
    documents: ["Pickup and delivery addresses with contact numbers", "Description of the contents"],
    faqs: [
      {
        q: "Is same-day delivery available everywhere in India?",
        a: "It depends on the distance, route and pickup time. Share both locations and we will confirm whether it can be delivered the same day.",
      },
      {
        q: "What is the latest time I can book?",
        a: "The earlier, the better. The cut-off depends on the route, so call us as soon as you know about the shipment.",
      },
      {
        q: "Can same-day delivery connect with an international shipment?",
        a: "Yes. Documents arriving from abroad can be moved onward the same day, and urgent shipments can be rushed to the airport for an international booking.",
      },
    ],
    related: ["road-freight", "door-to-door-courier", "international-courier"],
  },
  {
    slug: "road-freight",
    h1: "Road Freight Services in India",
    metaTitle: "Road Freight & Truck Transportation Services in India",
    metaDescription:
      "Road freight for domestic cargo across India. Truck transportation between cities, industrial areas, ports and warehouses, planned around your cargo.",
    lead: "Truck transportation for domestic cargo between cities, industrial areas, ports and warehouses across India.",
    image: { ...img.road, alt: "Branded cargo truck carrying freight on a highway" },
    spec: [
      { label: "Ships", value: "Domestic cargo of most sizes" },
      { label: "Network", value: "City to city, port to warehouse" },
      { label: "Priced on", value: "Weight, volume, distance and vehicle" },
      { label: "Connects", value: "Ports, airports, rail and warehouses" },
    ],
    body: [
      "Road freight is the backbone of domestic logistics in India — flexible, direct and able to reach factory gates and warehouses that rail and air cannot.",
      "We plan the vehicle and routing around the cargo, and can connect road movements with sea and air shipments at ports and airports.",
    ],
    includes: [
      { title: "Vehicle planning", text: "The right vehicle for the cargo's size and weight." },
      { title: "Loading coordination", text: "Pickup timed with your dispatch schedule." },
      { title: "Transit follow-up", text: "Updates from our desk until delivery." },
      { title: "Port & airport links", text: "First and last mile for international shipments." },
    ],
    goodFor: ["Factory-to-warehouse movements", "Port and airport transfers", "Distribution to dealers and branches", "Project and machinery cargo"],
    documents: ["Invoice and e-way bill (where applicable)", "Delivery address and contact", "Packing list for multi-piece cargo"],
    faqs: [
      {
        q: "Do you handle part loads?",
        a: "Share the weight and volume of your cargo and we will advise whether it should move as a part load or a dedicated vehicle.",
      },
      {
        q: "Can road freight connect with my export shipment?",
        a: "Yes. We can move cargo from your premises to the port or airport as part of the export booking.",
      },
      {
        q: "Who arranges the e-way bill?",
        a: "The e-way bill is generated by the consignor or consignee as per GST rules. We will tell you what is needed before pickup.",
      },
    ],
    related: ["railway-freight", "warehousing", "same-day-delivery"],
  },
  {
    slug: "railway-freight",
    h1: "Railway Freight Services in India",
    metaTitle: "Railway Freight & Rail Cargo Services in India",
    metaDescription:
      "Rail cargo for long-distance domestic routes in India where cost efficiency matters more than speed. Booking, documentation and road connections at both ends.",
    lead: "Rail-based transportation for longer domestic routes where cost efficiency matters more than speed.",
    image: { ...img.rail, alt: "Freight train carrying cargo containers" },
    spec: [
      { label: "Ships", value: "Heavier domestic consignments" },
      { label: "Best on", value: "Long-distance routes" },
      { label: "Priced on", value: "Weight, volume and route" },
      { label: "First & last mile", value: "By road" },
    ],
    body: [
      "For long routes across the country, rail moves heavy cargo at a lower cost than road and with steady, predictable schedules.",
      "We book the rail movement and connect it with road transport at both ends, so the cargo travels from your premises to the consignee without you managing separate transporters.",
    ],
    includes: [
      { title: "Rail booking", text: "Cargo booked on a suitable rail service for the route." },
      { title: "Road connections", text: "Pickup to the railhead and delivery from the destination." },
      { title: "Documentation", text: "Invoices and consignment paperwork coordinated." },
      { title: "Follow-up", text: "Updates from our desk through the journey." },
    ],
    goodFor: ["Long-haul movements across India", "Heavy industrial goods", "Bulk agricultural and food products", "Regular, planned dispatches"],
    documents: ["Invoice and e-way bill (where applicable)", "Consignee details", "Packing list"],
    faqs: [
      {
        q: "When is rail better than road?",
        a: "On long distances with heavier cargo, rail is usually more economical. For shorter routes or urgent cargo, road is often faster and simpler.",
      },
      {
        q: "Do you arrange delivery from the railway station?",
        a: "Yes. We connect the rail leg with road transport for pickup and final delivery.",
      },
      {
        q: "Can you combine rail with an export or import?",
        a: "Yes. Rail and road can carry cargo between inland locations and the port for international shipments.",
      },
    ],
    related: ["road-freight", "sea-freight", "warehousing"],
  },
  {
    slug: "warehousing",
    h1: "Warehousing & Cargo Storage Services",
    metaTitle: "Warehousing & Cargo Storage Services in India",
    metaDescription:
      "Secure warehousing for cargo awaiting dispatch, consolidation or onward delivery. Storage connected to courier, air, sea, road and rail services.",
    lead: "Secure storage for cargo awaiting dispatch, consolidation or onward domestic delivery.",
    image: { ...img.warehouse, alt: "Warehouse with racked pallets and stored cargo" },
    spec: [
      { label: "Stores", value: "Cargo awaiting dispatch or delivery" },
      { label: "Use for", value: "Consolidation, staging, buffer stock" },
      { label: "Priced on", value: "Space, duration and handling" },
      { label: "Connects", value: "Every transport mode we offer" },
    ],
    body: [
      "Warehousing bridges the gap between arrival and dispatch. Imported cargo can wait for onward delivery, export cargo can be consolidated before it ships, and stock can be held close to where it is needed.",
      "Because storage sits alongside our transport services, cargo moves in and out without extra hand-offs to other providers.",
    ],
    includes: [
      { title: "Short- and medium-term storage", text: "Space for cargo between movements." },
      { title: "Consolidation", text: "Multiple consignments combined into one shipment." },
      { title: "Inward & outward handling", text: "Receiving, storage and dispatch coordinated." },
      { title: "Onward transport", text: "Delivery by courier, road, rail, air or sea." },
    ],
    goodFor: ["Imported cargo awaiting delivery", "Export consolidation", "Buffer stock for distribution", "Project cargo staging"],
    documents: ["Invoice and packing list for stored goods", "Instructions for onward dispatch"],
    faqs: [
      {
        q: "How long can cargo be stored?",
        a: "From a few days to longer periods, depending on availability. Tell us the expected duration when you enquire.",
      },
      {
        q: "Can you consolidate shipments from different suppliers?",
        a: "Yes. Cargo from several suppliers can be received, held and combined before it is shipped.",
      },
      {
        q: "Is warehousing priced separately?",
        a: "Storage is quoted on space, duration and handling, and can be combined with the transport quotation.",
      },
    ],
    related: ["import-shipment", "road-freight", "sea-freight"],
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);

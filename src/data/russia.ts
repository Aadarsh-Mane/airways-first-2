/**
 * Content for /mumbai-to-russia.
 *
 * Customs notes checked 28 Dec 2026: EUR 200 / 31 kg limit for parcels to individuals, 15% above EUR 200
 * (minimum EUR 2 per extra kg). Source: EEC Council Decision No. 107, Russian Post, USPS country conditions.
 * verify with the client: services offered to Russia, pickup cities and cities served.
 */

export const russiaCities = ["Moscow", "Saint Petersburg", "Kazan", "Yekaterinburg", "Novosibirsk", "Nizhny Novgorod", "Samara", "Rostov-on-Don"];

export const russiaAudience = [
  {
    id: "business",
    title: "For business",
    lead: "For exporters, manufacturers and traders who send goods or papers to a company in Russia.",
    send: ["Export cargo by air or sea", "Product samples for buyers", "Contracts, invoices and trade documents", "Machine parts, tools and spare parts", "Garments, textiles, tea, spices and packed food"],
    papers: [
      "Commercial invoice and packing list with HS codes",
      "IEC, GST and KYC of your company",
      "Shipping bill for commercial exports",
      "Certificate of origin, if your buyer asks for it",
      "EAC certificate or declaration, for products that need it",
      "Name and tax number of the importer in Russia",
    ],
    cta: "Get a business quote",
    message: "Hello AIRWAYS FIRST, I want to send business cargo from Mumbai to Russia.\n\nGoods:\nWeight:\nCity in Russia:",
  },
  {
    id: "personal",
    title: "For personal use",
    lead: "For families, students and anyone sending a parcel to a person in Russia.",
    send: ["University and visa documents", "Clothes, books and household items", "Gifts for family and friends", "Sealed and labelled food items", "Extra luggage for students"],
    papers: [
      "Aadhaar, PAN or passport of the sender",
      "List of items with quantity and value",
      "Full name, address and mobile number of the receiver",
      "Passport or tax number (INN) of the receiver, if customs asks for it",
    ],
    cta: "Get a parcel quote",
    message: "Hello AIRWAYS FIRST, I want to send a personal parcel from Mumbai to Russia.\n\nItems:\nWeight:\nCity in Russia:",
  },
] as const;

export const russiaModes = [
  { name: "Courier", best: "Documents, samples and parcels", how: "Door to door", href: "/services/international-courier" },
  { name: "Air freight", best: "Commercial cargo that is urgent", how: "Airport to airport, or to the door", href: "/services/air-freight" },
  { name: "Sea freight", best: "Heavy or large cargo", how: "Port to port, or to the door", href: "/services/sea-freight" },
];

export const russiaRules = [
  {
    title: "€200 and 31 kg limit for personal parcels",
    text: "A parcel to an individual is duty free up to €200 in value and 31 kg in weight. Above this, Russian customs charges 15% on the extra value, and at least €2 for each extra kg. The receiver pays it.",
  },
  {
    title: "EAC certificate for some products",
    text: "Many products sold in Russia need an EAC certificate or declaration. The importer normally arranges it. Please check with your buyer before the goods leave India.",
  },
  {
    title: "Sanctions and airline rules",
    text: "Some airlines, shipping lines and banks do not accept certain goods or companies for Russia. We check your goods and the receiver first, and tell you if we cannot send them.",
  },
];

export const russiaCheckFirst = [
  "Electronics, drones and computer parts",
  "Batteries",
  "Healthcare products and supplements",
  "Food, spices, seeds and plants",
  "Chemicals and liquids",
  "Dual-use goods that need an Indian export licence",
];

export const russiaFaqs = [
  {
    q: "Do you send courier from Mumbai to Russia?",
    a: "Yes. We send documents, parcels and commercial cargo from Mumbai to Russia. Give us the city and address in Russia, the weight and the list of goods, and we will confirm the service before you book.",
  },
  {
    q: "How many days does it take from Mumbai to Russia?",
    a: "It depends on the service, the city and customs. Flights and routes to Russia also change from time to time. We give you the expected number of days with the quote.",
  },
  {
    q: "What is the price of courier from Mumbai to Russia?",
    a: "The price depends on weight, size, goods and city. We charge on actual weight or volume weight, whichever is higher. Volume weight is length × width × height in cm ÷ 5,000.",
  },
  {
    q: "Do you collect from Pune, Thane and Navi Mumbai also?",
    a: "Yes. We collect from Mumbai, Navi Mumbai, Thane and Pune. For any other city, send us the address and we will confirm.",
  },
  {
    q: "Who pays customs duty in Russia?",
    a: "The receiver normally pays the duty. For business cargo, the importer in Russia files the customs declaration and pays the duty and tax.",
  },
  {
    q: "Can I send food items to Russia?",
    a: "Sealed and labelled food can be sent in small quantity for personal use, but some items are restricted. Commercial food exports need extra certificates. Send us the list and we will check.",
  },
];

/**
 * Destination guides for /countries/[slug]. Customs notes are general guidance that is
 * stable over time; the team confirms current requirements on every quote. Review with
 * the client before launch.
 */

export type CountryPage = {
  slug: string;
  code: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  cities: string[];
  popular: string[];
  customs: { title: string; text: string }[];
  checkFirst: string[];
  faqs: { q: string; a: string }[];
};

export const countryPages: CountryPage[] = [
  {
    slug: "usa",
    code: "US",
    name: "United States",
    short: "USA",
    metaTitle: "Courier to USA from India — Documents, Parcels & Cargo",
    metaDescription:
      "Send a courier from India to the USA. Door-to-door delivery of documents, parcels and commercial shipments to all US states, with help on invoices, FDA rules and duties.",
    lead: "Documents, parcels, gifts and commercial shipments from India to any address in the United States — door-to-door or by air freight.",
    cities: ["New York", "New Jersey", "California", "Texas", "Illinois", "Florida", "Washington", "Georgia"],
    popular: ["University and immigration documents", "Gifts and personal parcels to family", "Business samples and e-commerce stock", "Spares and commercial cargo"],
    customs: [
      {
        title: "Food needs FDA prior notice",
        text: "Food items shipped to the US must be registered with the US Food and Drug Administration before arrival. Send packaged, sealed and labelled food only, and tell us exactly what is inside.",
      },
      {
        title: "Describe every item clearly",
        text: "US Customs expects a detailed invoice — what each item is, what it is made of, how many and its value. Vague descriptions such as “gift items” are a common cause of holds.",
      },
      {
        title: "Duties for the recipient",
        text: "Import duties and fees, where they apply, are normally paid by the recipient. Ask us about a duty-paid option if the recipient should pay nothing on delivery.",
      },
    ],
    checkFirst: ["Medicines and supplements", "Food, spices and homemade items", "Ayurvedic and herbal products", "Batteries and electronics", "Seeds, plants and soil", "Leather and animal products"],
    faqs: [
      {
        q: "How long does a courier take from India to the USA?",
        a: "It depends on the service level and the destination city. We share the expected transit time for your exact pickup and delivery address with the quotation.",
      },
      {
        q: "Can I send food items to the USA?",
        a: "Packaged, sealed and labelled food is generally accepted with FDA prior notice. Homemade food, meat and some dairy items are restricted. Tell us what you want to send and we will confirm.",
      },
      {
        q: "Do you deliver to every US state?",
        a: "Yes, we deliver across the United States. Share the full address with ZIP code so we can confirm the service.",
      },
    ],
  },
  {
    slug: "uk",
    code: "GB",
    name: "United Kingdom",
    short: "UK",
    metaTitle: "Courier to UK from India — Door-to-Door Delivery",
    metaDescription:
      "International courier from India to the UK. Door-to-door delivery to London, Birmingham, Manchester and across England, Scotland, Wales and Northern Ireland.",
    lead: "Door-to-door courier and air freight from India to London and every part of England, Scotland, Wales and Northern Ireland.",
    cities: ["London", "Birmingham", "Manchester", "Leicester", "Leeds", "Glasgow", "Edinburgh", "Cardiff"],
    popular: ["Documents for students and professionals", "Clothing, gifts and festival parcels", "Samples for UK buyers", "Commercial consignments"],
    customs: [
      {
        title: "VAT and duty on arrival",
        text: "Shipments into the UK may attract import VAT and, above certain values, customs duty. These are usually paid by the recipient before delivery.",
      },
      {
        title: "EORI for business recipients",
        text: "Commercial shipments to a UK business generally need the importer's EORI number on the paperwork. Ask your buyer for it before we book.",
      },
      {
        title: "Accurate invoice values",
        text: "Declare the true value and a clear description of every item. Under-declared values can lead to delays and penalties.",
      },
    ],
    checkFirst: ["Meat, dairy and food of animal origin", "Medicines", "Plants and seeds", "Batteries and power banks", "Perfumes and aerosols", "Ayurvedic products"],
    faqs: [
      {
        q: "How long does a courier take from India to the UK?",
        a: "Transit depends on the service and the delivery postcode. We confirm the expected time with your quotation.",
      },
      {
        q: "Will the recipient pay anything on delivery?",
        a: "If UK VAT or duty applies, the recipient is usually asked to pay it before delivery. A duty-paid option can be discussed for some shipments.",
      },
      {
        q: "Can I send sweets and snacks to the UK?",
        a: "Sealed, commercially packed sweets and snacks without meat or dairy are generally accepted. Share the list with us before packing.",
      },
    ],
  },
  {
    slug: "canada",
    code: "CA",
    name: "Canada",
    short: "Canada",
    metaTitle: "Courier to Canada from India — Parcels & Documents",
    metaDescription:
      "Send a courier from India to Canada. Door-to-door delivery to Toronto, Brampton, Vancouver, Calgary, Montreal and all provinces, with customs paperwork support.",
    lead: "Parcels, documents and commercial shipments from India to Toronto, Vancouver and every Canadian province — door-to-door.",
    cities: ["Toronto", "Brampton", "Mississauga", "Vancouver", "Surrey", "Calgary", "Edmonton", "Montreal"],
    popular: ["Parcels for students and new residents", "Festival gifts for family", "Documents and certificates", "Business samples and cargo"],
    customs: [
      {
        title: "Duties and taxes",
        text: "Canadian customs may charge duty and sales tax (GST/HST) on imported goods. These are generally paid by the recipient.",
      },
      {
        title: "Food and agricultural items",
        text: "Canada controls food, plant and animal products closely. Commercially packaged items are usually easier to clear than loose or homemade ones.",
      },
      {
        title: "Personal effects for new residents",
        text: "People moving to Canada may be able to import their personal belongings under specific rules. Tell us if the shipment is part of a move.",
      },
    ],
    checkFirst: ["Food, spices and homemade sweets", "Medicines", "Seeds, plants and wood items", "Batteries", "Meat and dairy", "Cosmetics in bulk"],
    faqs: [
      {
        q: "How long does a courier take from India to Canada?",
        a: "It varies with the service level and the province. We give you the expected transit time with the quote.",
      },
      {
        q: "Can students send their belongings to Canada?",
        a: "Yes. We regularly help students send clothes, books and personal items. Tell us what you are sending so we can advise on packing and paperwork.",
      },
      {
        q: "Do you deliver outside the major cities?",
        a: "Yes. Share the full address with postal code and we will confirm the service for that location.",
      },
    ],
  },
  {
    slug: "uae",
    code: "AE",
    name: "United Arab Emirates",
    short: "UAE",
    metaTitle: "Courier to UAE from India — Dubai, Abu Dhabi & Sharjah",
    metaDescription:
      "International courier and cargo from India to the UAE. Door-to-door delivery to Dubai, Abu Dhabi, Sharjah and all emirates, plus air and sea freight for businesses.",
    lead: "Courier, air freight and sea freight from India to Dubai, Abu Dhabi, Sharjah and every emirate — for families and businesses alike.",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Al Ain", "Umm Al Quwain"],
    popular: ["Personal parcels and documents", "Trade samples and commercial cargo", "Textiles, garments and food products", "Machinery and spare parts"],
    customs: [
      {
        title: "Medicines need approval",
        text: "Some medicines, including certain prescription drugs, are controlled in the UAE and may need prior approval. Always check before sending any medication.",
      },
      {
        title: "Commercial cargo",
        text: "Commercial imports are cleared by the consignee, typically a trade-licensed company. Share the consignee's details when you request a quote.",
      },
      {
        title: "Clear invoices",
        text: "A detailed invoice with item descriptions and values helps clearance go smoothly, for personal and business shipments alike.",
      },
    ],
    checkFirst: ["Medicines and supplements", "Food products", "E-cigarettes and tobacco", "Religious and printed material", "Batteries", "Cosmetics in bulk"],
    faqs: [
      {
        q: "How long does a courier take from India to Dubai?",
        a: "The UAE is one of the closest major destinations from Mumbai. We confirm the expected transit for your service with the quote.",
      },
      {
        q: "Can you ship commercial cargo to the UAE by sea?",
        a: "Yes. Heavier and high-volume cargo can move by sea freight, and urgent consignments by air.",
      },
      {
        q: "Can I send medicines to the UAE?",
        a: "Some medicines are controlled and need approval. Share the names of the medicines and the prescription with us before booking.",
      },
    ],
  },
];

export const getCountryPage = (slug: string) => countryPages.find((c) => c.slug === slug);

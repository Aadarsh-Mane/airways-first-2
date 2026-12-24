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
    metaTitle: "Courier to USA from India, Documents, Parcels and Cargo",
    metaDescription:
      "Send a courier from India to the USA. Documents, parcels and commercial cargo to all states. Help with invoice, food rules and customs duty.",
    lead: "We send documents, parcels, gifts and commercial cargo from India to all US states.",
    cities: ["New York", "New Jersey", "California", "Texas", "Illinois", "Florida", "Washington", "Georgia"],
    popular: ["University and immigration documents", "Gifts and parcels for family", "Business samples and online store stock", "Spare parts and commercial cargo"],
    customs: [
      {
        title: "Food items need FDA notice",
        text: "The US FDA must be informed before food items arrive. Send only sealed, packed and labelled food, and tell us exactly what is inside.",
      },
      {
        title: "Write a clear invoice",
        text: "Mention each item, what it is made of, the quantity and the value. If you only write “gift items”, customs may hold the parcel.",
      },
      {
        title: "Duty is paid by the receiver",
        text: "If duty applies, the receiver normally pays it. If you want to pay it yourself, ask us before booking.",
      },
    ],
    checkFirst: ["Healthcare products and supplements", "Food, spices and homemade items", "Ayurvedic and herbal products", "Batteries and electronics", "Seeds, plants and soil", "Leather and animal products"],
    faqs: [
      {
        q: "How many days does it take from India to the USA?",
        a: "It depends on the service and the city. We give you the expected number of days with the quote.",
      },
      {
        q: "Can I send food items to the USA?",
        a: "Sealed and labelled food is generally accepted with FDA prior notice. Homemade food, meat and some dairy items are restricted. Send us the list and we will check.",
      },
      {
        q: "Do you deliver to all US states?",
        a: "Yes. Send us the full address with ZIP code and we will confirm.",
      },
    ],
  },
  {
    slug: "uk",
    code: "GB",
    name: "United Kingdom",
    short: "UK",
    metaTitle: "Courier to UK from India, Door-to-Door Delivery",
    metaDescription:
      "Courier from India to the UK. Door to door delivery to London, Birmingham, Manchester and all parts of England, Scotland, Wales and Northern Ireland.",
    lead: "Door to door courier and air freight from India to London and all other parts of the UK.",
    cities: ["London", "Birmingham", "Manchester", "Leicester", "Leeds", "Glasgow", "Edinburgh", "Cardiff"],
    popular: ["Documents for students and professionals", "Clothes, gifts and festival parcels", "Samples for UK buyers", "Commercial cargo"],
    customs: [
      {
        title: "VAT and duty",
        text: "UK customs may charge VAT, and also duty above a certain value. The receiver usually pays this before delivery.",
      },
      {
        title: "EORI number for companies",
        text: "If you are sending goods to a UK company, their EORI number is generally needed on the documents. Ask your buyer for it before booking.",
      },
      {
        title: "Declare the correct value",
        text: "Write the true value and a clear description of each item. A wrong value can cause delay and a penalty.",
      },
    ],
    checkFirst: ["Meat, dairy and animal food products", "Healthcare products", "Plants and seeds", "Batteries and power banks", "Perfumes and aerosols", "Ayurvedic products"],
    faqs: [
      {
        q: "How many days does it take from India to the UK?",
        a: "It depends on the service and the postcode. We confirm the time with your quote.",
      },
      {
        q: "Will the receiver have to pay anything?",
        a: "If VAT or duty applies, the receiver usually pays it before delivery. For some shipments the sender can pay instead. Ask us before booking.",
      },
      {
        q: "Can I send sweets and snacks to the UK?",
        a: "Factory packed sweets and snacks without meat or dairy are generally accepted. Send us the list before you pack.",
      },
    ],
  },
  {
    slug: "canada",
    code: "CA",
    name: "Canada",
    short: "Canada",
    metaTitle: "Courier to Canada from India, Parcels and Documents",
    metaDescription:
      "Send a courier from India to Canada. Door to door delivery to Toronto, Brampton, Vancouver, Calgary, Montreal and all provinces.",
    lead: "We send parcels, documents and commercial cargo from India to all Canadian provinces, door to door.",
    cities: ["Toronto", "Brampton", "Mississauga", "Vancouver", "Surrey", "Calgary", "Edmonton", "Montreal"],
    popular: ["Parcels for students and new residents", "Festival gifts for family", "Documents and certificates", "Business samples and cargo"],
    customs: [
      {
        title: "Duty and tax",
        text: "Canadian customs may charge duty and GST/HST on goods. The receiver generally pays this.",
      },
      {
        title: "Food and farm items",
        text: "Canada checks food, plant and animal products strictly. Factory packed items are easier to clear than loose or homemade ones.",
      },
      {
        title: "Shifting to Canada",
        text: "People moving to Canada may be allowed to bring personal belongings under separate rules. Tell us if this is your case.",
      },
    ],
    checkFirst: ["Food, spices and homemade sweets", "Healthcare products", "Seeds, plants and wood items", "Batteries", "Meat and dairy", "Cosmetics in bulk"],
    faqs: [
      {
        q: "How many days does it take from India to Canada?",
        a: "It depends on the service and the province. We give you the expected time with the quote.",
      },
      {
        q: "Can students send their belongings to Canada?",
        a: "Yes. Students send clothes, books and personal items with us. Give us the list and we will guide you on packing and documents.",
      },
      {
        q: "Do you deliver outside the big cities?",
        a: "Yes. Send us the address with postal code and we will confirm.",
      },
    ],
  },
  {
    slug: "uae",
    code: "AE",
    name: "United Arab Emirates",
    short: "UAE",
    metaTitle: "Courier to UAE from India, Dubai, Abu Dhabi and Sharjah",
    metaDescription:
      "Courier and cargo from India to the UAE. Door to door delivery to Dubai, Abu Dhabi, Sharjah and all emirates. Air and sea freight for businesses.",
    lead: "Courier, air freight and sea freight from India to Dubai, Abu Dhabi, Sharjah and all other emirates.",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Al Ain", "Umm Al Quwain"],
    popular: ["Personal parcels and documents", "Trade samples and commercial cargo", "Textiles, garments and food products", "Machinery and spare parts"],
    customs: [
      {
        title: "Healthcare products may need approval",
        text: "Some tablets, syrups and other healthcare products that are normal in India are controlled in the UAE and need approval before sending. Always check with us first.",
      },
      {
        title: "Commercial cargo",
        text: "The receiver, usually a company with a trade licence, clears commercial cargo. Send us their details when you ask for the price.",
      },
      {
        title: "Clear invoice",
        text: "Write each item and its value on the invoice. This applies to personal parcels also.",
      },
    ],
    checkFirst: ["Healthcare products and supplements", "Food products", "E-cigarettes and tobacco", "Religious and printed material", "Batteries", "Cosmetics in bulk"],
    faqs: [
      {
        q: "How many days does it take from India to Dubai?",
        a: "Dubai is close to Mumbai, so it is quicker than most other countries. We confirm the time with your quote.",
      },
      {
        q: "Can you send commercial cargo to the UAE by sea?",
        a: "Yes. Heavy cargo can go by sea and urgent cargo by air.",
      },
      {
        q: "Can I send tablets or other healthcare products to the UAE?",
        a: "Some are controlled and need approval before sending. Give us the product names and the doctor's papers before booking and we will check.",
      },
    ],
  },
];

export const getCountryPage = (slug: string) => countryPages.find((c) => c.slug === slug);

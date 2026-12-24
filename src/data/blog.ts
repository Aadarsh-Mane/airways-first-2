/** Blog articles. Original, general guidance — reviewed by the client before publishing. */

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: "Guides" | "Freight" | "Customs";
  date: string; // ISO
  minutes: number;
  intro: string;
  sections: { h: string; p: string[]; list?: string[] }[];
  related: string;
};

export const articles: Article[] = [
  {
    slug: "air-freight-vs-sea-freight",
    title: "Air freight or sea freight: which one should you use?",
    description: "How to choose between air and sea for your export or import cargo, based on time, weight, value and type of goods.",
    category: "Freight",
    date: "2026-12-21",
    minutes: 3,
    intro:
      "Customers ask us this question often. The answer depends on how heavy the cargo is, when it must reach and what kind of goods you are sending.",
    sections: [
      {
        h: "Check the delivery date first",
        p: [
          "Air freight takes days. Sea freight takes weeks, and you also have to add time for the port and for transport at both ends.",
          "If a delay will stop your production or cancel an order, use air. If you are sending regular stock and have time, sea will save you money.",
        ],
      },
      {
        h: "Then check weight and size",
        p: [
          "For air, we charge on actual weight or volume weight, whichever is higher. Volume weight is length × width × height in cm ÷ 5,000. A big but light box can therefore cost more than you expect.",
          "Sea freight becomes much cheaper per kilo when the cargo is heavy or large.",
        ],
        list: [
          "Small, light and costly goods: air.",
          "Heavy goods or full pallets: sea.",
          "If you are not sure, ask for both prices.",
        ],
      },
      {
        h: "Think about the value of the goods",
        p: [
          "When costly goods are at sea for weeks, your money is stuck for that time. Air reduces this period. For low value goods in bulk, air is usually too expensive.",
        ],
      },
      {
        h: "Some goods cannot go by air",
        p: [
          "Many chemicals, lithium batteries and aerosols have strict limits on aircraft, and some are not allowed at all. Send us the MSDS before you decide.",
        ],
      },
      {
        h: "Ask us for a price",
        p: [
          "Send us the weight, box size, type of goods and delivery date. We will give you the options for your route.",
        ],
      },
    ],
    related: "air-freight",
  },
  {
    slug: "international-shipping-documents",
    title: "Documents required for international shipping from India",
    description: "Invoice, packing list, KYC and other declarations. What each document is and when you need it.",
    category: "Customs",
    date: "2026-12-21",
    minutes: 3,
    intro:
      "Many shipments get delayed at customs because a document is missing or the invoice is not clear. Keep these papers ready before pickup.",
    sections: [
      {
        h: "Invoice",
        p: [
          "Every shipment other than documents needs an invoice. Use a commercial invoice when you have sold the goods. Use a proforma invoice for gifts, samples and personal items.",
          "Write what each item is, what it is made of, the quantity and the value. Do not write only “gift items” or “personal goods”. Customs will ask questions.",
        ],
      },
      {
        h: "Packing list",
        p: [
          "This is needed when you send more than one box or commercial goods. It shows what is in each box with weight and size. It should match the invoice.",
        ],
      },
      {
        h: "KYC of the sender",
        p: [
          "Individuals can give Aadhaar, PAN or passport. Companies give their GST registration, and IEC for commercial exports.",
        ],
      },
      {
        h: "Extra papers for some goods",
        p: ["Some goods are accepted only with additional documents:"],
        list: [
          "MSDS for chemicals, liquids and powders",
          "Non-DG declaration for chemicals that are not dangerous",
          "Dangerous goods declaration for hazardous items",
          "Battery declaration for electronics with lithium batteries",
          "Licence or certificate for controlled goods, such as healthcare products and some food items",
        ],
      },
      {
        h: "Rules of the destination country",
        p: [
          "Some countries have their own rules. The USA needs FDA notice for food. UK companies need an EORI number. The UAE needs approval for certain healthcare products. We tell you what applies when we send the quote.",
        ],
      },
    ],
    related: "international-courier",
  },
  {
    slug: "volumetric-weight-explained",
    title: "What is volumetric weight and how is it calculated?",
    description: "How courier and cargo companies calculate volumetric weight, with examples and ways to reduce your cost.",
    category: "Guides",
    date: "2026-12-21",
    minutes: 2,
    intro:
      "A big box takes up space in the aircraft or truck even if it is light. That is why courier and cargo companies check the size as well as the weight.",
    sections: [
      {
        h: "The formula",
        p: [
          "Volumetric weight = length × width × height in cm ÷ 5,000. We use the same formula for all our services.",
          "We compare this with the actual weight and charge whichever is higher. This is called the chargeable weight.",
        ],
      },
      {
        h: "Example",
        p: [
          "Your box is 50 × 40 × 40 cm and weighs 6 kg. The volumetric weight is 50 × 40 × 40 ÷ 5,000 = 16 kg. You pay for 16 kg.",
          "If the same items fit in a 40 × 30 × 30 cm box, the volumetric weight is 7.2 kg. You pay for 7.2 kg.",
        ],
      },
      {
        h: "How to reduce it",
        p: [],
        list: [
          "Use the smallest strong box that fits your items.",
          "Vacuum pack clothes and soft items.",
          "Do not use more filling than you need, but protect fragile items properly.",
          "If you have many small boxes, check if one box takes less space.",
        ],
      },
      {
        h: "Use our calculator",
        p: [
          "Enter your box size in our weight calculator to see the chargeable weight. We confirm the final weight at booking.",
        ],
      },
    ],
    related: "international-courier",
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

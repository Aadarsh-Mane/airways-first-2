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
    title: "Air freight vs sea freight: how to choose for your cargo",
    description:
      "Cost, speed, cargo size and risk — a practical comparison of air and sea freight for exporters and importers in India.",
    category: "Freight",
    date: "2026-12-21",
    minutes: 6,
    intro:
      "Most commercial shipments leaving India could travel either by air or by sea. The right choice is rarely about which mode is “better” — it comes down to how heavy the cargo is, how quickly it has to arrive, and what a delay would cost you.",
    sections: [
      {
        h: "Start with the deadline",
        p: [
          "Air freight moves cargo between airports in days. Sea freight moves it between ports in weeks, and the sailing schedule, port handling and inland transport all add time at each end.",
          "If a late shipment means a stopped production line, a missed launch or a cancelled order, the higher air freight cost is often the cheaper outcome. If the cargo is replenishment stock planned months ahead, paying for speed you don't need rarely makes sense.",
        ],
      },
      {
        h: "Then look at weight and volume",
        p: [
          "Air freight is charged on chargeable weight: the higher of the actual weight and the volumetric weight (length × width × height in cm ÷ 6,000). Light but bulky cargo gets expensive quickly.",
          "Sea freight is charged on volume (cubic metres) or by the container. As cargo gets heavier and larger, the cost per kilo by sea falls far below air.",
        ],
        list: [
          "Small, light, high-value consignments usually suit air.",
          "Heavy, bulky or palletised cargo usually suits sea.",
          "In between, compare both — the answer depends on the route.",
        ],
      },
      {
        h: "Consider the value of the goods",
        p: [
          "High-value goods tie up working capital while they are in transit. Moving them by air shortens that period, which can offset part of the freight cost. Lower-value bulk goods rarely justify the premium.",
        ],
      },
      {
        h: "Check the cargo's restrictions",
        p: [
          "Some goods are restricted in the air. Many chemicals, lithium batteries, aerosols and other dangerous goods face tighter limits on aircraft than on ships, and some cannot fly at all. Share the MSDS before deciding on a mode.",
        ],
      },
      {
        h: "You don't have to choose blind",
        p: [
          "When you request a quotation with the weight, dimensions, cargo type and deadline, we compare the realistic options for your route and explain the trade-off before you book.",
        ],
      },
    ],
    related: "air-freight",
  },
  {
    slug: "international-shipping-documents",
    title: "The documents you need to ship internationally from India",
    description:
      "Invoice, packing list, KYC and the declarations some goods need — what each shipping document is for and when you need it.",
    category: "Customs",
    date: "2026-12-21",
    minutes: 5,
    intro:
      "Most delays at customs come down to paperwork: a missing invoice, a vague description, or a declaration that should have travelled with the goods. Here is what each document does, so you can prepare it before pickup.",
    sections: [
      {
        h: "Invoice: commercial or proforma",
        p: [
          "Every non-document shipment needs an invoice. A commercial invoice is used when goods are sold; a proforma invoice is used for gifts, samples and personal items where no sale takes place.",
          "Customs uses the invoice to assess duty, so describe each item plainly — what it is, what it is made of, how many, and its value. “Gift items” or “personal goods” on their own invite questions.",
        ],
      },
      {
        h: "Packing list",
        p: [
          "For multi-box and commercial shipments, the packing list tells customs and the carrier what is in each package, with weights and dimensions. It should match the invoice exactly.",
        ],
      },
      {
        h: "KYC of the sender",
        p: [
          "International shipments from India need the sender's KYC. Individuals typically provide Aadhaar, PAN or passport details; businesses provide their GST registration and Importer Exporter Code (IEC) for commercial exports.",
        ],
      },
      {
        h: "Declarations for special cargo",
        p: ["Some goods need additional paperwork before they can be accepted:"],
        list: [
          "MSDS (material safety data sheet) for chemicals, liquids and powders",
          "Non-DG declaration for chemicals that are not classified as dangerous",
          "Dangerous goods declaration for classified hazardous materials",
          "Battery declarations for electronics with lithium batteries",
          "Licences or certificates for controlled goods such as medicines or some food products",
        ],
      },
      {
        h: "Destination requirements",
        p: [
          "Destination countries add their own rules — food registration for the United States, EORI numbers for business recipients in the UK, approvals for certain medicines in the UAE. We confirm the destination-specific requirements with every quotation.",
        ],
      },
    ],
    related: "international-courier",
  },
  {
    slug: "volumetric-weight-explained",
    title: "Volumetric weight explained: why a light parcel can cost more",
    description:
      "How couriers and airlines calculate volumetric and chargeable weight, with worked examples and tips to reduce your shipping cost.",
    category: "Guides",
    date: "2026-12-21",
    minutes: 4,
    intro:
      "If a large box of clothes has ever cost more to ship than you expected, volumetric weight is the reason. Carriers sell space as well as weight, so a light but bulky parcel is charged for the room it takes up.",
    sections: [
      {
        h: "The formula",
        p: [
          "Volumetric weight is the box's length × width × height in centimetres, divided by a standard divisor. Express couriers commonly use 5,000; air cargo commonly uses 6,000.",
          "The carrier then charges the higher of the actual weight and the volumetric weight. That higher figure is the chargeable weight.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "A box measuring 50 × 40 × 40 cm weighs 6 kg. Its volumetric weight for express courier is 50 × 40 × 40 ÷ 5,000 = 16 kg. You pay for 16 kg, not 6.",
          "Pack the same contents into a 40 × 30 × 30 cm box and the volumetric weight drops to 7.2 kg — less than half.",
        ],
      },
      {
        h: "How to keep it down",
        p: [],
        list: [
          "Use the smallest sturdy box the contents fit in.",
          "Vacuum-pack clothing and soft items.",
          "Avoid excess void fill, but keep enough to protect fragile items.",
          "Combine several small boxes into one where it reduces total volume.",
        ],
      },
      {
        h: "Check before you book",
        p: [
          "Our weight calculator shows the volumetric and chargeable weight for your box in seconds. Share the dimensions when you request a quote and we will confirm the final figure.",
        ],
      },
    ],
    related: "international-courier",
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

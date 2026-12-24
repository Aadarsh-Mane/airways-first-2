/**
 * Same day airport-to-airport rate, supplied by the client on 24 Dec 2026.
 * Used on the homepage, /services/same-day-delivery, /services/airport-to-airport and the terms page.
 *
 * verify: the client's message gave the starting rate as ₹8,999 in one place and ₹8,990 for 1 kg
 * in another. The site shows one price everywhere. Change `price` below to update all pages.
 */
export const expressRate = {
  price: "₹8,990",
  weight: "1.0 Kg",
  gst: "GST @18% Will be Extra",
  mode: "Airport to Airport only",
  transit: "6-10 Hours",
  headline: "Same day delivery within 6-10 hours PAN India",
} as const;

/** The client's own wording. Please do not edit without checking with them. */
export const expressTerms: { label: string; text: string }[] = [
  { label: "Booking", text: "The document needs to be booked at the airport three hours before the flight departure." },
  {
    label: "Collection",
    text: "The person who goes to collect the documents must have an Aadhaar card and booking must be done in the same name.",
  },
  { label: "Payment", text: "Payment must be made in advance." },
  { label: "Duty and taxes", text: "Duty/Taxes charges levied at destination would be borne by consignee." },
  { label: "Weight", text: "Actual / Volume weight, whichever is higher will be charged." },
  {
    label: "Packing",
    text: "Airways International Pvt Ltd will not be responsible for any damages on the way. Therefore, packing should be done by the customer according to his own.",
  },
];

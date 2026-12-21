import Link from "next/link";
import { LegalDoc } from "@/components/layout/LegalDoc";
import { company } from "@/data/site";
import { legalEntity } from "@/data/legal";
import { pageMetadata } from "@/lib/seo/metadata";

// Draft terms — to be reviewed by the client's legal advisor before launch.
export const metadata = pageMetadata(
  "Terms & Conditions",
  "The terms that apply to shipments booked with AIRWAYS FIRST, including bookings, the shipper's responsibilities, customs, liability and claims.",
  "/terms-and-conditions",
);

export default function TermsPage() {
  return (
    <LegalDoc
      title="Terms & Conditions"
      path="/terms-and-conditions"
      updated="21 December 2026"
      intro={`These terms apply to quotations given and shipments booked with ${company.name}, a brand owned and operated by ${legalEntity.name} (CIN ${legalEntity.cin}, GSTIN ${legalEntity.gstin}). In these terms, “we”, “us” and “our” mean ${legalEntity.name}. Shipments are also carried under the terms of the carrier, airline or shipping line that moves them; where those terms conflict with these, the carrier's terms apply to that part of the journey.`}
      sections={[
        {
          id: "quotes",
          title: "Quotations",
          body: (
            <p>
              Quotations are based on the details you provide — destination, contents, actual and volumetric weight,
              dimensions and service level. If the details differ when the shipment is collected or measured by the
              carrier, the price will be revised. Quotations are valid for the period stated on them.
            </p>
          ),
        },
        {
          id: "shipper",
          title: "Your responsibilities as shipper",
          body: (
            <ul>
              <li>Describe the contents and declare their value accurately and completely.</li>
              <li>Provide the documents and KYC required for the shipment.</li>
              <li>Pack the goods adequately for transport.</li>
              <li>Do not tender prohibited items, or restricted items without the required approvals and declarations.</li>
            </ul>
          ),
        },
        {
          id: "prohibited",
          title: "Prohibited and restricted items",
          body: (
            <p>
              We do not accept items prohibited by law, by the carrier or by the destination country. Restricted items
              are accepted only with prior approval. See{" "}
              <Link href="/resources#items" className="font-semibold text-brand">
                prohibited &amp; restricted items
              </Link>
              .
            </p>
          ),
        },
        {
          id: "customs",
          title: "Customs, duties and taxes",
          body: (
            <p>
              Import duties, taxes and charges levied by the destination country are payable by the recipient unless
              agreed otherwise in writing. Shipments may be inspected, delayed or held by customs; we are not
              responsible for delays caused by customs or other authorities.
            </p>
          ),
        },
        {
          id: "transit",
          title: "Transit times",
          body: <p>Transit times we share are estimates and are not guaranteed, unless a guaranteed service is agreed in writing.</p>,
        },
        {
          id: "liability",
          title: "Liability and claims",
          body: (
            <p>
              Liability for loss or damage is limited as set out in the carrier&apos;s conditions of carriage and
              applicable law. Insurance can be arranged on request for an additional charge. Claims must be raised in
              writing, with supporting documents, as soon as possible and within the time limits set by the carrier.
            </p>
          ),
        },
        {
          id: "payment",
          title: "Payment",
          body: <p>Charges are payable as agreed at the time of booking. Additional charges raised by carriers or authorities for the shipment are payable by the customer.</p>,
        },
        {
          id: "ip",
          title: "Brand, content and intellectual property",
          body: (
            <p>
              {legalEntity.brand} is a brand of {legalEntity.name}. The {legalEntity.brand} name, the AF monogram and
              logo, and all content on this website — including text, photographs, graphics, layout and design — are
              owned by {legalEntity.name}, and all rights in them are reserved. They may not be copied, reproduced,
              republished or used, in whole or in part, without our prior written permission.
            </p>
          ),
        },
        {
          id: "law",
          title: "Governing law",
          body: <p>These terms are governed by the laws of India, and the courts at Mumbai have jurisdiction.</p>,
        },
      ]}
    />
  );
}

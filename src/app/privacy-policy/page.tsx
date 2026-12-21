import { LegalDoc } from "@/components/layout/LegalDoc";
import { company } from "@/data/site";
import { legalEntity } from "@/data/legal";
import { pageMetadata } from "@/lib/seo/metadata";

// Draft policy — to be reviewed by the client's legal advisor before launch.
export const metadata = pageMetadata(
  "Privacy Policy",
  "How AIRWAYS FIRST collects, uses, shares and protects personal information when you use our website and logistics services.",
  "/privacy-policy",
);

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Privacy Policy"
      path="/privacy-policy"
      updated="21 December 2026"
      intro={`This policy explains how ${legalEntity.name}, which owns and operates the ${company.name} brand (“we”, “us”), handles personal information when you visit this website, request a quotation, or ship with us. We process personal data in line with India's Digital Personal Data Protection Act, 2023 and other applicable law.`}
      sections={[
        {
          id: "collect",
          title: "Information we collect",
          body: (
            <>
              <p>We collect only what we need to quote for, book and deliver your shipments:</p>
              <ul>
                <li>Contact details — name, company, phone number, email and address.</li>
                <li>Shipment details — sender and recipient details, contents, value, weight and dimensions.</li>
                <li>KYC documents required by law for international shipments, such as identity proof, GST or IEC.</li>
                <li>Messages you send us by phone, WhatsApp, email or the forms on this website.</li>
                <li>Basic technical data when you browse the site, such as device type and pages visited.</li>
              </ul>
            </>
          ),
        },
        {
          id: "use",
          title: "How we use it",
          body: (
            <ul>
              <li>To prepare quotations and respond to your enquiries.</li>
              <li>To book, document, track and deliver shipments.</li>
              <li>To complete customs and regulatory requirements in India and the destination country.</li>
              <li>To send service updates about your shipment.</li>
              <li>To improve our website and services.</li>
            </ul>
          ),
        },
        {
          id: "share",
          title: "Who we share it with",
          body: (
            <>
              <p>
                To move a shipment, we share the necessary details with carriers, airlines, shipping lines, transport
                partners, customs authorities and customs brokers in India and abroad. We share information with
                authorities where the law requires it.
              </p>
              <p>We do not sell your personal information.</p>
            </>
          ),
        },
        {
          id: "forms",
          title: "Website forms and WhatsApp",
          body: (
            <p>
              When you submit a quotation or contact form, the details you enter — including your name, mobile
              number, email and shipment details — are sent to us so our team can prepare a quotation and follow up
              with you by phone, WhatsApp or email. You can also choose to send the same details to us on WhatsApp or
              by email; those providers process messages under their own privacy policies.
            </p>
          ),
        },
        {
          id: "retention",
          title: "How long we keep it",
          body: (
            <p>
              We keep shipment and KYC records for as long as needed to provide the service and to meet legal, tax and
              customs record-keeping requirements, and then delete or anonymise them.
            </p>
          ),
        },
        {
          id: "security",
          title: "Security",
          body: <p>We take reasonable technical and organisational measures to protect personal information from loss, misuse and unauthorised access.</p>,
        },
        {
          id: "rights",
          title: "Your rights",
          body: (
            <p>
              You may ask to access, correct or erase your personal information, withdraw consent where processing is
              based on consent, and raise a grievance with us. Some information must be retained to meet legal
              obligations.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              For privacy questions or requests, email{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand">
                {company.email}
              </a>{" "}
              or write to {legalEntity.name}, {legalEntity.registeredOffice.lines.join(", ")}.
            </p>
          ),
        },
      ]}
    />
  );
}

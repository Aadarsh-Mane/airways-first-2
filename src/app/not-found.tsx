import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-mist">
      <div className="wrap py-24 lg:py-32">
        <p className="eyebrow text-brand">Error 404</p>
        <h1 className="mt-4 text-[2.4rem] font-semibold sm:text-[3.2rem]">This page has not arrived.</h1>
        <p className="mt-4 max-w-lg text-ink-2">
          The address may be wrong, or the page may have moved. Head back to the homepage or track your shipment.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to homepage</ButtonLink>
          <ButtonLink href="/track-shipment" tone="outline">Track Shipment</ButtonLink>
        </div>
        <p className="mt-10 text-sm text-ink-3">
          Need help? <Link href="/#faq" className="font-semibold text-charcoal underline underline-offset-4">Read our FAQ</Link>
        </p>
      </div>
    </section>
  );
}

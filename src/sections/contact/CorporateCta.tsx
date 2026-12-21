import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Phone, WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";
import { whatsappLink } from "@/lib/constants/navigation";

export function CorporateCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-brand text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_26px)]"
        aria-hidden="true"
      />
      <div className="wrap relative grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-6">
          <p className="eyebrow text-white/75">Business enquiries</p>
          <h2 id="cta-title" className="mt-4 text-[1.9rem] leading-tight font-semibold sm:text-[2.6rem]">
            Planning a shipment? Speak to our logistics desk.
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-white/85">
            Share what you are sending and where. We will recommend the right service and confirm a quotation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/request-a-quote" tone="white">
              Get a Quote <ArrowRight width={18} height={18} />
            </ButtonLink>
            <a
              href={company.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] border border-white/50 px-5 font-semibold transition-colors hover:border-white hover:bg-white hover:text-brand"
            >
              <Phone width={18} height={18} /> {company.phoneDisplay}
            </a>
            <a
              href={whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, I would like to discuss a shipment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-btn)] px-3 font-semibold hover:bg-white/10"
            >
              <WhatsApp width={18} height={18} /> WhatsApp
            </a>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <Image
            src="/images/plane-left.webp"
            alt="AIRWAYS FIRST aircraft in red and white livery"
            width={2145}
            height={692}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="-mr-5 ml-auto h-auto w-[115%] max-w-none drop-shadow-[0_24px_24px_rgb(0_0_0/0.25)] md:-mr-8 lg:-mr-24 lg:w-[125%]"
          />
        </div>
      </div>
    </section>
  );
}

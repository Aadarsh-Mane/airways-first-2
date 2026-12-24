import Image from "next/image";
import { ButtonLink, SectionLabel } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { company, offices, yearsInBusiness } from "@/data/site";

const facts = [
  { k: "Offices", v: offices.map((o) => o.city).join(" · ") },
  { k: "In business since", v: `${company.foundedYear} (${yearsInBusiness} years)` },
  { k: "Services", v: "Air · Sea · Road · Rail" },
  { k: "Imports", v: `From ${company.importCountries} countries` },
];

export function CompanyProfile() {
  return (
    <section aria-labelledby="about-title" className="overflow-x-clip bg-mist py-20 lg:py-28">
      <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Visual */}
        <div className="reveal relative lg:col-span-5">
          <div className="relative mx-auto max-w-[460px] pt-10">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[var(--radius-panel)] bg-charcoal">
              <div
                className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_22px)]"
                aria-hidden="true"
              />
              <p
                className="absolute top-6 left-6 font-display text-[4.5rem] leading-none font-bold text-white/10 select-none"
                aria-hidden="true"
              >
                AF
              </p>
            </div>
            <Image
              src="/images/plane-right.webp"
              alt="AIRWAYS FIRST cargo aircraft in red and white livery"
              width={2117}
              height={672}
              sizes="(min-width: 1024px) 560px, 110vw"
              className="pointer-events-none absolute top-[34%] -left-[14%] w-[128%] max-w-none drop-shadow-[0_26px_24px_rgb(0_0_0/0.35)]"
            />
            <div className="absolute -bottom-6 left-0 max-w-[16rem] rounded-[8px] bg-brand p-5 text-white shadow-xl sm:-left-6">
              <p className="font-display text-[1.8rem] leading-none font-semibold">{yearsInBusiness} years</p>
              <p className="mt-2 text-[0.95rem] leading-snug font-medium">
                in courier and cargo business, since {company.foundedYear}.
              </p>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="reveal lg:col-span-7 lg:pl-6">
          <SectionLabel>About AIRWAYS FIRST</SectionLabel>
          <h2 id="about-title" className="mt-5 text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
            {yearsInBusiness} years of experience in courier and cargo.
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-[1.02rem] leading-relaxed text-ink-2">
            <p>
              We started in {company.foundedYear} as Airways Logistics. In 2024 we became Airways International Private Limited. AIRWAYS FIRST is our brand.
            </p>
            <p>
              We send documents, parcels and commercial cargo from India to other countries, bring imports into India and move goods within India by air, road and rail.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 border-t border-charcoal/15 sm:grid-cols-2">
            {facts.map((f, i) => (
              <div
                key={f.k}
                className={`border-b border-charcoal/15 py-5 ${i % 2 === 0 ? "sm:border-r sm:pr-6" : "sm:pl-6"}`}
              >
                <dt className="text-[0.75rem] font-semibold tracking-[0.12em] text-brand uppercase">{f.k}</dt>
                <dd className="mt-1.5 font-display text-[1.02rem] font-medium text-charcoal">{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/about-us" tone="primary">
              More about us <ArrowRight width={18} height={18} />
            </ButtonLink>
            <ButtonLink href="/contact-us" tone="outline">
              Visit our offices
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight, Mail } from "@/components/ui/icons";
import { earnings, investorFacts, investorSteps } from "@/data/investors";
import { company, yearsInBusiness } from "@/data/site";
import { pageMetadata } from "@/lib/seo/metadata";
import { InvestorForm } from "@/sections/investors/InvestorForm";

const PATH = "/investors";

export const metadata = pageMetadata(
  "Investors, Company Facts and Enquiry",
  "Basic facts about AIRWAYS FIRST for investors: history, registration, services and how the business earns. Contact the management for a private discussion.",
  PATH,
);

/** Years that carry a label on the ruler. */
const marks: Record<number, string> = { [company.foundedYear]: "Started as Airways Logistics", 2024: "Became a private limited company" };

export default function InvestorsPage() {
  const years = Array.from({ length: yearsInBusiness + 1 }, (_, i) => company.foundedYear + i);
  const last = years[years.length - 1];

  return (
    <>
      {/* Hero: the ship sails along a ruler with one mark for every year in business */}
      <section className="overflow-hidden bg-white">
        <div className="wrap pt-10 md:pt-12">
          <Breadcrumbs items={[{ label: "Investors", href: PATH }]} />
          <div className="mt-8 grid grid-cols-1 items-end gap-8 md:mt-12 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pb-16">
              <h1 className="text-[2.3rem] leading-[1.08] font-semibold sm:text-[2.8rem] lg:text-[3.4rem]">{yearsInBusiness} years in courier and cargo</h1>
              <p className="mt-5 max-w-lg text-[1.08rem] leading-relaxed text-ink-2">
                This page is for investors and business partners. It has the basic facts about our company and a form to contact the management.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#enquiry">
                  Contact the management <ArrowRight width={18} height={18} />
                </ButtonLink>
                <ButtonLink href="#facts" tone="outline">
                  Company facts
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Image
                src="/images/ship-red.webp"
                alt="AIRWAYS FIRST container ship"
                width={3000}
                height={1473}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="-mb-3 ml-auto h-auto w-full max-w-[680px]"
              />
            </div>
          </div>
        </div>
        <div className="relative bg-charcoal text-white">
          <div className="wrap pt-0 pb-8">
            <div className="flex justify-between" aria-hidden="true">
              {years.map((y) => (
                <span key={y} className={`w-[2px] ${y === last || marks[y] ? "h-9 bg-brand" : y % 5 === 0 ? "h-6 bg-white/70" : "h-3.5 bg-white/35"}`} />
              ))}
            </div>
            <ol className="mt-4 grid grid-cols-3 gap-4 sm:flex sm:justify-between">
              <li>
                <p className="font-display text-[1.35rem] font-semibold tabular-nums sm:text-[1.6rem]">{company.foundedYear}</p>
                <p className="text-[0.86rem] leading-snug text-white/70 sm:text-[0.95rem]">{marks[company.foundedYear]}</p>
              </li>
              <li className="sm:absolute sm:right-[max(12rem,calc((100vw-1360px)/2+13rem))] sm:text-right">
                <p className="font-display text-[1.35rem] font-semibold tabular-nums sm:text-[1.6rem]">2024</p>
                <p className="text-[0.86rem] leading-snug text-white/70 sm:text-[0.95rem]">{marks[2024]}</p>
              </li>
              <li className="text-right">
                <p className="font-display text-[1.35rem] font-semibold sm:text-[1.6rem]">Today</p>
                <p className="text-[0.86rem] leading-snug text-white/70 sm:text-[0.95rem]">AIRWAYS FIRST</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Facts with the place to check each one */}
      <section id="facts" className="scroll-mt-20 bg-white py-16 lg:py-24" aria-labelledby="facts-title">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <h2 id="facts-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem] lg:col-span-7">
              Facts you can check yourself
            </h2>
            <p className="leading-relaxed text-ink-2 lg:col-span-4 lg:col-start-9">Each line has a link to the page or government website where you can verify it.</p>
          </div>
          <dl className="mt-10 border-t-2 border-charcoal">
            {investorFacts.map((f) => {
              const ext = f.href.startsWith("http");
              const Icon = ext ? ArrowUpRight : ArrowRight;
              return (
                <div key={f.label} className="grid grid-cols-1 gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[17rem_1fr_auto] md:items-baseline">
                  <dt className="text-ink-2">{f.label}</dt>
                  <dd className={`text-[1.2rem] font-semibold break-words sm:text-[1.35rem] ${f.mono ? "font-mono tracking-wide" : "font-display"}`}>{f.value}</dd>
                  <dd className="max-md:mt-1">
                    <Link
                      href={f.href}
                      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex items-center gap-2 py-1 text-[0.94rem] font-semibold text-brand hover:text-brand-dark"
                    >
                      {f.check} <Icon width={16} height={16} />
                    </Link>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* How the business earns */}
      <section className="bg-mist py-16 lg:py-24" aria-labelledby="earn-title">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="earn-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
              How the business earns
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-ink-2">Customers pay us for each shipment. The price depends on the service.</p>
          </div>
          <ul className="lg:col-span-8">
            {earnings.map((e) => (
              <li key={e.name} className="grid grid-cols-1 gap-x-8 gap-y-3 border-t border-charcoal/20 py-7 first:border-t-2 first:border-charcoal sm:grid-cols-2">
                <h3 className="font-display text-[1.25rem] font-semibold sm:row-span-2">{e.name}</h3>
                <p>
                  <span className="block text-[0.86rem] text-ink-2">Who pays</span>
                  {e.customers}
                </p>
                <p>
                  <span className="block text-[0.86rem] text-ink-2">Charged on</span>
                  {e.basis}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="scroll-mt-20 bg-charcoal py-16 lg:py-24" aria-labelledby="enq-title">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="text-white lg:col-span-5 lg:pr-6">
            <h2 id="enq-title" className="text-[1.8rem] leading-tight font-semibold sm:text-[2.4rem]">
              Contact the management
            </h2>
            <ol className="mt-9">
              {investorSteps.map((s, i) => (
                <li key={s.title} className="relative grid grid-cols-[1.75rem_1fr] pb-7 last:pb-0">
                  {i < investorSteps.length - 1 && <span className="absolute top-3 bottom-[-0.5rem] left-[5px] w-[2px] bg-white/20" aria-hidden="true" />}
                  <span className="relative mt-[0.45rem] size-3 bg-brand" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-[1.1rem] font-semibold">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-white/75">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a href={`mailto:${company.email}?subject=${encodeURIComponent("Investor enquiry")}`} className="mt-9 inline-flex items-center gap-3 font-semibold break-all underline-offset-4 hover:underline">
              <Mail className="shrink-0 text-brand" /> {company.email}
            </a>
          </div>
          <div className="relative lg:col-span-7">
            <InvestorForm />
          </div>
        </div>
      </section>

      <section className="bg-white py-12" aria-labelledby="note-title">
        <div className="wrap grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-10">
          <h2 id="note-title" className="font-display text-[1.1rem] font-semibold lg:col-span-3">
            Please note
          </h2>
          <p className="max-w-3xl leading-relaxed text-ink-2 lg:col-span-9">
            This page is only for information. It is not an offer, advertisement or invitation to the public to buy shares or any other securities of the company, or to give deposits. Any investment will be discussed privately and only as per the Companies Act, 2013 and other applicable laws.
          </p>
        </div>
      </section>
    </>
  );
}

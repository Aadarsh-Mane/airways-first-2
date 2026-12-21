import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Facebook, Instagram, LinkedIn, Mail, Phone, Pin } from "@/components/ui/icons";
import { company, offices, services } from "@/data/site";
import { legalEntity } from "@/data/legal";

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Industries", href: "/industries" },
  { label: "Countries", href: "/countries" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Company Information", href: "/company-information" },
  { label: "Contact", href: "/contact-us" },
];
const supportLinks = [
  { label: "Track Shipment", href: "/track-shipment" },
  { label: "Get a Quote", href: "/request-a-quote" },
  { label: "Shipping Documents", href: "/documents" },
  { label: "FAQ", href: "/#faq" },
];

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-[0.75rem] font-semibold tracking-[0.14em] text-white/50 uppercase">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[0.92rem] text-white/80 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-charcoal pb-24 text-white md:pb-0">
      <div className="wrap grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo variant="on-dark" />
          <p className="mt-6 max-w-sm text-[0.93rem] leading-relaxed text-white/65">
            International courier, air and sea freight, import shipments, domestic road and rail freight, same-day
            delivery and warehousing — from Mumbai to the world.
          </p>
          <p className="mt-4 max-w-sm text-[0.85rem] leading-relaxed text-white/55">
            {legalEntity.brand} is a brand owned and operated by{" "}
            <Link href="/company-information" className="font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline">
              {legalEntity.name}
            </Link>
            .
          </p>
          <ul className="mt-6 flex gap-2">
            {[
              { href: company.social.instagram, label: "Instagram", Icon: Instagram },
              { href: company.social.linkedin, label: "LinkedIn", Icon: LinkedIn },
              { href: company.social.facebook, label: "Facebook", Icon: Facebook },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-grid size-10 place-items-center rounded-[7px] border border-line-dark text-white/75 transition-colors hover:border-brand hover:bg-brand hover:text-white"
                >
                  <Icon width={18} height={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          <Col title="Services" links={services.slice(0, 6).map((s) => ({ label: s.title, href: `/services/${s.slug}` }))} />
          <Col title="Company" links={companyLinks} />
          <Col title="Support" links={supportLinks} />
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-[0.75rem] font-semibold tracking-[0.14em] text-white/50 uppercase">Offices</h2>
          <ul className="mt-4 space-y-5">
            {offices.map((o) => (
              <li key={o.id}>
                <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="group flex gap-3">
                  <Pin width={18} height={18} className="mt-0.5 shrink-0 text-brand" />
                  <span className="text-[0.88rem] leading-relaxed text-white/70 group-hover:text-white">
                    <span className="block font-semibold text-white">{o.name}</span>
                    {o.lines.join(", ")}
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={company.phoneHref} className="flex items-center gap-3 text-[0.92rem] text-white/80 hover:text-white">
                <Phone width={18} height={18} className="text-brand" /> {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-3 text-[0.92rem] break-all text-white/80 hover:text-white"
              >
                <Mail width={18} height={18} className="shrink-0 text-brand" /> {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal entity strip */}
      <div className="border-t border-line-dark">
        <div className="wrap py-6">
          <dl className="grid grid-cols-1 gap-x-10 gap-y-3 text-[0.8rem] sm:grid-cols-2 lg:grid-cols-[auto_auto_auto_1fr]">
            {[
              ["Legal entity", legalEntity.name],
              ["CIN", legalEntity.cin],
              ["GSTIN", legalEntity.gstin],
              ["Registered office", legalEntity.registeredOffice.lines.join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.68rem] font-semibold tracking-[0.14em] text-white/40 uppercase">{k}</dt>
                <dd className={`mt-0.5 text-white/75 ${k === "CIN" || k === "GSTIN" ? "font-mono tracking-wide" : ""}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.82rem] text-white/50 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-3xl leading-relaxed">
            © {new Date().getFullYear()} {legalEntity.name}. All rights reserved. {legalEntity.brand}, the AF monogram
            and all website content are the property of {legalEntity.name}.
          </p>
          <ul className="flex shrink-0 flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/company-information" className="hover:text-white">
                Company Information
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

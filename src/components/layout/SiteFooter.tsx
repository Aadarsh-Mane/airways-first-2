import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Mail, Phone, Pin } from "@/components/ui/icons";
import { RussiaFlag } from "@/components/ui/RussiaArt";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { company, offices, services } from "@/data/site";
import { legalEntity, ownershipLine } from "@/data/legal";

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Industries", href: "/industries" },
  { label: "Countries", href: "/countries" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Mumbai to Russia", href: "/mumbai-to-russia" },
  { label: "Investors", href: "/investors" },
  { label: "Contact", href: "/contact-us" },
];
const supportLinks = [
  { label: "Track Shipment", href: "/track-shipment" },
  { label: "Get a Quote", href: "/request-a-quote" },
  { label: "Business Account", href: "/business-account" },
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
            <Link href={l.href} className={`text-[0.92rem] text-white/80 transition-colors hover:text-white ${l.href === "/mumbai-to-russia" ? "whitespace-nowrap" : ""}`}>
              {l.label}
              {l.href === "/mumbai-to-russia" && <RussiaFlag className="ml-2 inline-block h-3 align-[-1px]" outline="light" />}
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
            International courier and cargo company, in business since {company.foundedYear}. We handle courier, air freight, sea freight, imports, road, rail, same day delivery and warehousing.
          </p>
          <SocialLinks className="mt-6" />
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

      <div className="border-t border-line-dark">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.82rem] text-white/50 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-3xl leading-relaxed">
            © {new Date().getFullYear()} {legalEntity.brand}. All rights reserved.
            <span className="mt-1 block">{ownershipLine}</span>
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

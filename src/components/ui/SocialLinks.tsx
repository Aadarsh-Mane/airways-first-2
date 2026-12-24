import { Arattai, Facebook, Instagram, LinkedIn, WhatsApp } from "@/components/ui/icons";
import { company } from "@/data/site";

/** The company's social profiles. URLs live in src/data/site.ts. */
export const socialProfiles = [
  { label: "Instagram", href: company.social.instagram, Icon: Instagram },
  { label: "LinkedIn", href: company.social.linkedin, Icon: LinkedIn },
  { label: "Facebook", href: company.social.facebook, Icon: Facebook },
  { label: "WhatsApp Channel", href: company.social.whatsappChannel, Icon: WhatsApp },
  { label: "Arattai", href: company.social.arattai, Icon: Arattai },
];

/** Row of square icon links, for dark (footer) and light (drawer) surfaces. */
export function SocialLinks({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const surface = tone === "dark" ? "border-line-dark text-white/75" : "border-line text-charcoal";
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socialProfiles.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${company.name} on ${label}`}
            className={`inline-grid size-11 place-items-center rounded-[7px] border transition-colors hover:border-brand hover:bg-brand hover:text-white ${surface}`}
          >
            <Icon width={18} height={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}

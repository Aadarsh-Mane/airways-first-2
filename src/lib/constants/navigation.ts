import { serviceGroups, services } from "@/data/site";

/**
 * Shows a small "Soon" marker next to pages that are not built yet.
 * Useful while the site is in development — set to false before a client demo
 * or launch.
 */
export const SHOW_ROADMAP_BADGES = true;

export type NavLink = { label: string; href: string; live: boolean };

export const primaryNav: NavLink[] = [
  { label: "About Us", href: "/about-us", live: false },
  { label: "Services", href: "/services", live: false },
  { label: "Industries", href: "/industries", live: false },
  { label: "Countries", href: "/countries", live: false },
  { label: "Resources", href: "/resources", live: false },
  { label: "Contact", href: "/contact-us", live: false },
];

export const serviceMenu = serviceGroups.map((group) => ({
  group,
  items: services
    .filter((s) => s.group === group)
    .map((s) => ({ label: s.title, href: `/services/${s.slug}`, live: false })),
}));

export const whatsappLink = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

import type { Metadata } from "next";
import { company } from "@/data/site";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? company.url;

/**
 * Preview picture for WhatsApp, LinkedIn, Facebook etc. Next.js replaces the whole
 * openGraph object on each page, so every page that sets openGraph must spread this in.
 * Raise ?v= whenever the picture changes, so apps fetch the new one.
 */
export const shareDefaults = {
  type: "website" as const,
  siteName: company.name,
  locale: "en_IN",
  images: [{ url: "/og-image.jpg?v=2", width: 1200, height: 630, type: "image/jpeg", alt: "AIRWAYS FIRST aircraft. India to 197 countries. Courier, air and sea cargo." }],
};

/** Metadata for placeholder pages: unique title, canonical, and noindex until content ships. */
export function comingSoonMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: true },
  };
}

/** Metadata for a live, indexable page. */
export function pageMetadata(title: string, description: string, path: string, absoluteTitle = false): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { ...shareDefaults, title, description, url: path },
  };
}

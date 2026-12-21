import type { Metadata } from "next";
import { company } from "@/data/site";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? company.url;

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
    openGraph: { title, description, url: path },
  };
}

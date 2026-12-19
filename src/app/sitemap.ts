import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo/metadata";

/**
 * Only live (indexable) pages are listed. Add each page here as it moves out of
 * "coming soon" and its noindex flag is removed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}

import type { MetadataRoute } from "next";
import { articles } from "@/data/blog";
import { countryPages } from "@/data/country-pages";
import { servicePages } from "@/data/service-pages";
import { siteUrl } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    entry("/", 1),
    entry("/services", 0.9),
    ...servicePages.map((s) => entry(`/services/${s.slug}`, 0.9)),
    entry("/mumbai-to-russia", 0.9),
    entry("/business-account", 0.8),
    entry("/countries", 0.8),
    ...countryPages.map((c) => entry(`/countries/${c.slug}`, 0.8)),
    entry("/request-a-quote", 0.8),
    entry("/track-shipment", 0.7),
    entry("/about-us", 0.6),
    entry("/industries", 0.6),
    entry("/contact-us", 0.7),
    entry("/investors", 0.5),
    entry("/resources", 0.6),
    entry("/documents", 0.6),
    entry("/blog", 0.5, "weekly"),
    ...articles.map((a) => ({ ...entry(`/blog/${a.slug}`, 0.5), lastModified: new Date(a.date) })),
    entry("/company-information", 0.3, "yearly"),
    entry("/privacy-policy", 0.2, "yearly"),
    entry("/terms-and-conditions", 0.2, "yearly"),
  ];
}

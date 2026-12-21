import Link from "next/link";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo/jsonld";

export type Crumb = { label: string; href: string };

/** Visible breadcrumb trail + BreadcrumbList structured data. "Home" is added automatically. */
export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(trail))} />
      <nav aria-label="Breadcrumb" className={`text-[0.82rem] ${light ? "text-white/55" : "text-ink-3"}`}>
        <ol className="flex flex-wrap items-center gap-y-1">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.href} className="flex items-center">
                {last ? (
                  <span aria-current="page" className={light ? "text-white" : "text-charcoal"}>
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className={light ? "hover:text-white" : "hover:text-brand"}>
                      {c.label}
                    </Link>
                    <span className="mx-2 opacity-60" aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

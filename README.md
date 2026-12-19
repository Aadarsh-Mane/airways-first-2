# AIRWAYS FIRST — Website (Landing Page, Phase 1)

Enterprise website for AIRWAYS FIRST, an international courier and freight-forwarding company.
Built with **Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4**. There are no 3D or WebGL dependencies.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

Requires Node.js 18.18 or newer (Node 20+ recommended).
Set `NEXT_PUBLIC_SITE_URL` (for example `https://www.airwaysfirst.com`) so canonical URLs, the sitemap and the structured data use the live domain.

## What's built

**The homepage (`/`) is complete.** Its sections, in order:

1. Utility bar and sticky header with a Services mega menu, plus a mobile and tablet drawer
2. Hero with the shipment console: Quick Quote and Track tabs
3. Popular destinations directory
4. Company profile
5. Services index, with all 10 services grouped into 4 categories
6. 01 Air Freight
7. 02 Sea Freight
8. 03 Across India: road, rail, same-day delivery and warehousing
9. 04 Global network: 2D dot map and a region directory
10. Industries and cargo
11. Why AIRWAYS FIRST
12. Shipping process: a 5-step timeline
13. Google review summary
14. FAQ, as native accessible accordions, with FAQPage schema
15. Corporate call-to-action
16. Footer
17. A sticky Call / WhatsApp / Quote bar on mobile

**How the forms work (no fake data):**
- **Quick Quote** validates the details, then lets the customer send them to the team on WhatsApp or by email, with the message prefilled. It never shows a price.
- **Track** checks the AWB format and opens `/track-shipment?awb=…`. That page says plainly that live tracking isn't connected yet, and offers a WhatsApp status request.

## Roadmap — pages marked "Soon"

Every route in the site architecture already exists, so no navigation link is broken. Each one shows a "Page in progress" layout and is set to `noindex` until its real content ships.
The small **SOON** labels in the navigation are controlled by `SHOW_ROADMAP_BADGES` in `src/lib/constants/navigation.ts`. Set it to `false` before a client demo.

Suggested build order:
1. `/request-a-quote`: full enquiry form, plus an API route or email service for submissions
2. `/track-shipment`: carrier tracking API integration
3. `/services/[slug]`: 10 service pages
4. `/contact-us`: offices, map and form
5. `/about-us`
6. `/countries` and `/countries/[usa|uk|canada|uae]`
7. `/industries`, `/resources`, `/documents`, `/blog`
8. `/privacy-policy`, `/terms-and-conditions`

When a page goes live, remove `comingSoonMetadata` (or its noindex) and add the page to `src/app/sitemap.ts`.

## Content to verify with the client before launch

All business content is in **`src/data/site.ts`**. It was taken from the existing airwaysindia.in site and must be confirmed under the new brand:

- [ ] Final domain (`company.url`), phone, WhatsApp number and **new-brand email** (currently `india@airwaysindia.in`)
- [ ] Office addresses (Andheri East, Dombivli East) and office timings (currently a placeholder: Mon–Sat 10:00–19:00)
- [ ] The "imports from 220 countries" claim
- [ ] The Google rating ("Excellent", 174 reviews) and the review link (currently a Google search URL)
- [ ] Destination list and the industry and cargo categories, especially Dangerous Goods and Oil & Petroleum
- [ ] Social media URLs (LinkedIn and Facebook are placeholders)
- [ ] Individual testimonials: none are shown until approved quotes are supplied

No company history, years of experience, shipment counts, prices or certifications are claimed anywhere on the site.

## Project structure

```
src/
  app/                 routes, layout, sitemap, robots, icon, 404
  components/
    brand/             Logo + AF monogram (SVG)
    navigation/        SiteHeader (utility bar, mega menu, drawer)
    layout/            SiteFooter, MobileActionBar, ComingSoon
    ui/                Button, SectionLabel, icons
  sections/            one folder per homepage section
  data/site.ts         ALL business content (edit here)
  lib/
    constants/         navigation config
    seo/               metadata helpers, JSON-LD
public/images/         brand imagery (optimised WebP) + world-dots.svg
```

## Design system

- **Colours:** White `#FFFFFF`, Mist `#F3F4F6`, Bright Red `#E31B23`, Dark Red `#B3141A`, Charcoal `#1F2328`. They are defined as Tailwind theme tokens in `src/app/globals.css`.
- **Type:** Poppins (display) and Inter (body). Both are self-hosted through Fontsource, so there are no external font requests.
- **Grid:** 1280px content width with a 12-column layout on desktop. It collapses to fewer columns on tablet and to a single column on mobile.
- **Corner radius:** 7px on buttons and fields, 10px on panels.
- **Motion:** a zero-JavaScript CSS scroll reveal, applied only in browsers that support it and never when reduced motion is requested. The site is fully usable with all animation off.

## SEO already in place

- Unique title and meta description on every page, with canonical URLs and Open Graph (`/og-image.jpg`)
- JSON-LD for Organization, WebSite, LocalBusiness (one per office), Service list and FAQPage
- `sitemap.xml` and `robots.txt`, semantic HTML with one H1 per page, a skip link, and alt text on every image

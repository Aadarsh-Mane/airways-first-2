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

## Pages (all live)

Every route is built and indexable, and listed in `src/app/sitemap.ts`:

- `/request-a-quote`: export / import / domestic enquiry form with a live consignment label and volumetric / chargeable weight. Accepts `?service=`, `?to=` and `?from=` (ISO code) to prefill. Sends the enquiry by WhatsApp or email (no backend yet).
- `/business-account`: account opening form for companies. The GST number is checked and fills the state and company type (`src/lib/utils/gstin.ts`); routes add up to a monthly total. Content in `src/data/business-account.ts`.
- `/investors`: company facts with links to verify them, how the business earns, and a private enquiry form. Content in `src/data/investors.ts`.
- `/track-shipment`: AWB search (plain GET form), honest status-on-request panel, "where to find your AWB" receipt and a status glossary. Connect the carrier API here when it is supplied.
- `/services` and 10 `/services/[slug]` pages (content in `src/data/service-pages.ts`)
- `/countries` with a searchable, filterable directory of all 197 countries, plus guides for the USA, UK, Canada and UAE (`src/data/country-pages.ts`)
- `/contact-us`, `/about-us`, `/industries`, `/resources` (weight calculator, packing, prohibited items, glossary), `/documents`, `/blog` + 3 articles, `/privacy-policy`, `/terms-and-conditions`

**Logo:** `src/components/brand/Logo.tsx` holds both logos as vectors. Set `ACTIVE_LOGO` to `"airways"` (round emblem, sent by the client on 30 Dec 2026) or `"af"` (red AF tile) to switch the header, footer and loading screen. The browser tab icon (`src/app/icon.svg`) uses the emblem. The link preview image (`public/og-image.jpg`) still shows the AF tile.

**About page:** the scroll effects on `/about-us` are CSS only (`.yard`, `.year-stack` and `.shed` in `globals.css`) and switch off for reduced motion. The container stack adds one box per year from `company.foundedYear`.

**Country list:** `src/data/countries.ts` holds the 197 countries (193 UN members + Vatican City, Palestine, Kosovo, Taiwan; Hong Kong is listed but not counted). The searchable `CountrySelect` is used in the homepage Quick Quote and the quotation form; it also matches cities and short names (Dubai, UK, Toronto).

**Prices:** the only price shown is the client's same day airport-to-airport rate. It lives in `src/data/express-rate.ts` and appears on the homepage, `/services/same-day-delivery`, `/services/airport-to-airport` and the terms page. To show real prices, the client must supply a rate card (e.g. per-kg rates by zone and weight slab); the country data is ready to be mapped to zones.

**Before launch:** have the privacy policy and terms reviewed by the client's legal advisor; add approved PDFs to `public/documents/` and set `file` in `src/data/documents.ts` to switch "Request template" to "Download".

## Content to verify with the client before launch

All business content is in **`src/data/site.ts`**. It was taken from the existing airwaysindia.in site and must be confirmed under the new brand:

- [ ] Final domain (`company.url`), phone and WhatsApp number
- [x] Main email: `airwaysfirst@gmail.com` (client, 28 Dec 2026; set once in `src/data/site.ts`)
- [ ] `/business-account`: the benefits in the comparison table, the document list, and whether monthly billing is offered
- [ ] `/investors`: the contact steps (management call, office meeting, confidentiality agreement) and the notice, to be read by the client's CS or lawyer. The company is private limited, so do not add share prices, returns or an invitation to invest
- [ ] Office addresses (Andheri East, Dombivli East) and office timings (currently a placeholder: Mon–Sat 10:00–19:00)
- [ ] `/about-us`: GSTIN, CIN and "registered in 2024" are shown under Business details
- [ ] The "imports from 220 countries" claim
- [ ] The Google rating ("Excellent", 174 reviews) and the review link (currently a Google search URL)
- [ ] Destination list and the industry and cargo categories, especially Dangerous Goods and Oil & Petroleum
- [x] Social media URLs (Instagram, LinkedIn and Facebook supplied by the client, set in `src/data/site.ts`)
- [ ] Same day rate: the client wrote both ₹8,999 and ₹8,990 for 1 kg (site uses ₹8,990), and both 6-10 and 5-10 hours (site uses 6-10)
- [ ] Terms: the “AL” trademark, and whether the ₹1,000 liability limit should cover the website only
- [ ] Individual testimonials: none are shown until approved quotes are supplied

Company history (Airways Logistics, 2000; Airways International Private Limited, 2024) was supplied by the client on 24 Dec 2026. Years in business are counted from `company.foundedYear`.

Volumetric weight uses ÷ 5,000 for every service (`src/lib/utils/weight.ts`).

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

## Legal entity & lead capture (added 21 Dec 2026)

- **Ownership line** ("AIRWAYS FIRST is a brand owned and operated by Airways International Private Limited") appears in
  **one place only**, the last line of the footer (client request, 28 Dec 2026). Legal details live in
  `src/data/legal.ts` and are shown on `/company-information`. Terms and Privacy still name the legal company.
- **Certificates:** `public/legal/` (Certificate of Incorporation, GST REG-06). PAN card, TAN and bank/cheque
  details are deliberately **not** published.
- **Mandatory mobile number** on every enquiry form (home quick quote, service quick enquiry, request-a-quote,
  contact). Every submission is POSTed to `/api/enquiry` *before* the WhatsApp/email hand-off, so the lead is
  captured even if the customer never presses send.
- **Set at least one of these on the host (e.g. Vercel → Environment Variables):**
  - `LEAD_WEBHOOK_URL` — receives each lead as JSON (Google Apps Script → Google Sheet, Zapier, CRM)
  - `RESEND_API_KEY`, optional `LEAD_EMAIL_TO` (default `airwaysfirst@gmail.com`) and `LEAD_EMAIL_FROM` — emails each lead
  Without them, leads are only written to the server logs.

## Update, 28 Dec 2026

- **Hero banners** (`src/sections/hero/banners.tsx`): 1 courier, 2 PAN India same day airport to airport, 3 air & sea,
  4 Mumbai to Russia. Text is live HTML and backgrounds are vectors. Only the cut-outs are pictures (`public/images/*-hd.webp`, `ship-red.webp`).
- **Mumbai to Russia:** `/mumbai-to-russia`, content in `src/data/russia.ts`, navbar ticket in
  `src/components/navigation/RussiaTicket.tsx`. Client to confirm services, cities and goods accepted for Russia.
- **Origin cities:** `src/data/origin-cities.ts` (Mumbai, Navi Mumbai, Thane, Pune, plus "Other city").

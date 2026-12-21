# DomAiynLabs Website (Redesigned)

A formal, enterprise-grade Next.js website for **DomAiynLabs** — showcasing **Bayora** (enterprise AI security & assurance) and **Koala** (open-source AI security).

## What Was Improved From the Audit

- **Formal enterprise design:** Monochrome slate-obsidian (`#090a0c`) & alabaster (`#f4f4f1`) palette, sharp architectural geometry, subtle isometric contour canvas (`ResizeObserver` + `prefers-reduced-motion`), and zero playful/mascot clutter.
- **Always-visible navigation & accessible hero:** Sticky `<header>` from pixel `0` with responsive mobile drawer, semantic `<h1>`, dual CTAs, and reliable `#hash` deep-linking.
- **Complete Assurance Report (`#evidence`):** Populated `MODEL`, `VERSION`, and `SCOPE` fields, readable metrics without scroll-animation stalls, framework mappings (`OWASP LLM Top 10`, `NIST AI RMF`, `EU AI Act`, `ISO/IEC 42001`), and an interactive sample report modal with redacted attack traces + JSON export.
- **Interactive 6-layer Bayora architecture:** Studio hardware processor render paired with keyboard/ARIA-accessible tabs (`01 Sandbox` – `06 Continuous assurance`).
- **Fixed `/careers` and `/blog`:** Proper custom `<select>` styling (zero double arrows or overlapping icons), clean empty states (zero stuck skeleton boxes), `/careers` talent-network form, `/blog` starter research articles + dedicated `/blog/[slug]` pages, and consistent header/footer across all routes.
- **Production lead capture & governance:** Validated `POST /api/access` route handler with inline form errors, confirmation state, and fallback email link — plus `/security`, `/privacy`, and `/terms` pages.
- **Performance & SEO:** Eliminated the 1.53 MB global PNG preload and persistent Firestore real-time listeners; added `/robots.txt`, `/sitemap.xml`, dynamic `opengraph-image.tsx` (`1200×630`), per-route metadata, canonical URLs, and consistent `DomAiynLabs` branding.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before Production Launch

1. **Email delivery:** Wire `src/app/api/access/route.ts` to your preferred provider (e.g., Resend, Slack webhook, or HubSpot) using environment variables.
2. **Domain email:** Update `SITE.email` in `src/lib/site-config.ts` once your branded mailbox (`contact@domaiynlabs.com`) is active.
3. **Content:** Replace starter articles in `src/lib/blog-data.ts`, add live openings in `src/lib/careers-data.ts`, and review `/privacy` & `/terms` with legal counsel.
4. **Build & deploy:** Run `npm run build`, then deploy directly to Vercel or any Node.js host.

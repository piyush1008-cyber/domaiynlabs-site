# DomAiynLabs — Localhost Enterprise Platform

A formal, full-stack Next.js website for **DomAiynLabs**, presenting **Bayora** (enterprise AI security & assurance) and **Koala** (open-source AI security), complete with local persistence, automated email generation/preview, CMS management, and executive due-diligence views.

## Key Capabilities

* **Formal institutional design:** Obsidian (`#090a0c`), graphite (`#0f1115`), alabaster (`#f4f4f1`), sharp architectural geometry, monochrome isometric contour canvas (`ResizeObserver` + `prefers-reduced-motion`), 1px scroll-progress hairline, and `Manrope` / `Instrument Serif` / `JetBrains Mono` typography.
* **Bayora Security Architecture (`#architecture`):** Interactive 6-layer processor diagram with keyboard-accessible tabs (`←`/`→`/`↑`/`↓`) and Previous/Next stepper controls.
* **Documented Assurance (`#evidence`):** Complete illustrative report (`MODEL`, `VERSION`, `SCOPE`), **6×4 Control-to-Framework Coverage Matrix** (`OWASP LLM Top 10`, `NIST AI RMF`, `EU AI Act`, `ISO/IEC 42001`), interactive redacted attack-trace viewer, **Export JSON**, **Copy Summary**, and **Print / Save PDF** support (`@media print`).
* **Executive Due-Diligence FAQ (`#faq`) & Koala Workbench (`#koala`):** Accessible accordion FAQ and copyable open-source quickstart snippet linking to `https://github.com/DomAiynLabs/KOALA`.
* **Working Full-Stack Data Store (`data/store.json`):** Atomic server-side JSON store (`src/lib/db.ts`) backing briefings, talent profiles, automated email logs, blog articles, and career openings—with zero external database setup required on localhost.
* **Automated Email Engine (`src/lib/email-templates.ts`):** Every form submission generates **both** an internal Owner Alert email and a branded Prospect Confirmation HTML email. Runs in **Local Email Outbox Simulator** mode on localhost (previewable live inside `/admin`) and upgrades to live delivery automatically when `RESEND_API_KEY` is added to `.env.local`.
* **Internal Operations Console (`/admin`):** Manage briefing requests, talent profiles, statuses, HTML email previews, live `/blog` articles, and live `/careers` roles from one executive interface.
* **Governance & SEO:** `/security`, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`, `icon.svg`, dynamic `opengraph-image.tsx`, custom `SelectMenu` dropdowns, honeypot spam protection, and global toast notifications.

## Running Locally

```bash
npm install
cp .env.example .env.local   # optional: add RESEND_API_KEY for live email delivery
npm run build
npm run start
```

Open:
* Main site: `http://localhost:3000`
* Careers & Talent Network: `http://localhost:3000/careers`
* Research & Blog: `http://localhost:3000/blog`
* Operations Console & Email Outbox: `http://localhost:3000/admin`

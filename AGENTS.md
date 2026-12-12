# Muchiler Redesign (`muchiler.co.il`) — Agent Context & Architecture

This file is automatically loaded by Antigravity in every new conversation within this workspace. Load project docs on demand: read `docs/DESIGN_SYSTEM.md` only for UI/CSS tasks, and `docs/PROJECT_ROADMAP.md` only when planning a new phase (completed POC history is archived in `docs/CHANGELOG.md`).

## 1. Project Mission
Modernizing **Muchiler (`muchiler.co.il`)** — Israel's leading backpacker portal for South & Central America (currently stuck on legacy `Joomla 1.5` + `PHP 5.3.29` from 2011 with zero mobile viewport tag, despite ~63–73% mobile traffic and #1–#3 Google organic rankings).
We are building a **production-ready POC** whose UI, routing, and `Data Layer` are designed 1:1 to evolve into the full production site without throwing away code.

## 2. Core Architecture & Stack Rules
- **Framework**: `Next.js (App Router)` + `TypeScript` + `Tailwind CSS`.
- **Package Manager**: Always use `pnpm` (via `npx -y pnpm@latest <cmd>` if `pnpm` is not in global `$PATH`). Never install new packages without explicit user approval.
- **UI, Navigation & RTL**: Mobile-First (`390x844` primary target, graceful desktop adaptation), `shadcn/ui` patterns + `lucide-react` icons, `Rubik` headings + `Heebo` body, `dir="rtl" lang="he"`, and strict logical CSS properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `rtl:rotate-180`). 4-pillar navigation (`מדינות | שירותים לדרך | קבוצות ומדריכים | מוצ׳יקארד`, centralized in `src/data/navigation.ts`), mobile header (logo on right, hamburger on far left + search to its right), 4-tab auto-hide `BottomNav` (`מדינות | שירותים | קהילה | מוצ׳יקארד`), and open continuous country guide articles (zero accordions).
- **Design Tokens & Visual Assets (`docs/DESIGN_SYSTEM.md`)**: Single locked brand palette in `src/app/globals.css` — white `#ffffff`, cool sky-slate surface `#eaf2f8`, card edge `#d2e0ec`, heading ink `#0e2436`, Muchiler Blue `#0e5a8a`, Andes Green `#1b5e3f`, and MuchiCard VIP Navy `#0e2436` / Gold `#e8bc4a` (the 3-theme switcher is retired). Never hardcode arbitrary hex colors across components. Original transparent logo at `public/images/muchiler-logo.webp` and real local Pexels/Wikimedia travel photos in `public/images/`.
- **6 Locked UI Lego Components (`src/components/ui/`)**: `PageHeader` (3 variants), `SectionBand` + `SectionHeading`, `InfoCard` + `BusinessBenefitCard`, `PhotoCard`, `ActionBanner`, and `BusinessDetailSheet` (plus `CountryFlag` SVG flags), paired with `SiteHeader`, `BottomNav`, `MobileMenuDrawer`, and `SiteFooter`.
- **Data Layer Separation (`src/lib/data/index.ts` & `src/types/muchiler.ts`)**:
  - Pages/components NEVER import raw mock files directly; they call async repository functions in `src/lib/data/index.ts`.
  - **POC Stage**: Functions read structured real content from `src/data/*.ts`.
  - **Production Stage**: Functions swap to **Payload CMS v3** (`@payloadcms/db-postgres` + `@payloadcms/storage-s3` over **Supabase PostgreSQL & Storage**, see `docs/CMS_ARCHITECTURE.md`) via Payload Local API with `ISR` + `CACHE_TAGS`, PostgREST lockdown / `RLS`, private `private-selfies` bucket (`admin`-only + Amendment 13 retention cleanup), and redirect checkout to `Grow (Meshulam)` in Phase 1 (full `Grow Light API + Webhooks` automation is a **Phase 2 Add-on**).
- **SEO & Legacy URL Preservation**:
  - Canonical modern routes: `/`, `/countries`, `/countries/[slug]`, `/tools`, `/community`, `/muchicard`, `/muchicard/[country]`, `/accessibility`, `/privacy`, `/admin`.
  - Permanent `301` redirects handled centrally in `src/proxy.ts` + `src/data/redirects.json` (O(1) map lookup + legacy Joomla pattern matching with zero `next.config.ts` 1,000-redirect limit and zero DB calls, e.g., `/peru/perumain.html` & `/peru/peru.html` -> `/countries/peru`, `/muchicard.html` -> `/muchicard`, `/muchicard-sa/:country.html` & `/muchicard-ca/:country.html` -> `/muchicard/:country`).
  - POC/Staging environments default to `noindex, nofollow` (`layout.tsx` metadata, `robots.ts`, and `X-Robots-Tag` in `src/proxy.ts`) unless `ALLOW_INDEXING=true` is set in Production.

## 3. Key Domain Knowledge Discovered from Live Site Audit
- **Affiliate / Revenue Streams (preserve 100%)**:
  - `MuchiCard` membership (`149 ILS` / year, currently billed via `Grow / Meshulam`).
  - `MuchiBus` -> `https://muchibus.bookaway.com/?offer_id=34&aff_id=2490` (coupon `MUCHIBUS10`).
  - `Booking.com` -> `?aid=1902994`.
  - `Entrada` -> `https://www.entrada.co.il/`.
  - `FlyOut` (onward flight tickets) -> `https://www.flyout.co.il/`.
  - `Max Muchiler` (1% FX card), Travel Insurance leads, `Muchiler eSIM` (coupon `MUCHILER`), `Magnus` satellite, and Hostel Doctor (`wa.me/51982861802`).
- **MuchiCard Killer Upgrades**:
  - Filter by Country, City, Category, Free Search, AND **"מענה בעברית"** (`whatsappLang === 'he'`), generating pre-encoded Hebrew or English/Spanish `wa.me` messages.
  - **`דיס-המלצה` / Safety Warnings**: Displayed calmly in `/community#warnings` (while `getSafetyWarnings()` and `SAFETY_WARNINGS_DATA` keep `countrySlug` for future country-page integration).
  - Registration flow (`Stage 4.12`) mirrors their exact fields (Email, Phone, English Passport Name, Insurance Lead Checkbox, Selfie Upload without hat/glasses, unchecked Amendment 13 consent) -> redirect summary to `Grow` (no credit card stored on site) -> confirmation (`up to 2 business days`) + live **`MUCHI Card — VIP MEMBER CARD`** preview faithful to their royal-blue & gold `CardSample.jpg`.

## 4. Workflow Rules
- Communicate with the user in natural, concise Hebrew; keep code, identifiers, and commits in English.
- Plan before multi-file changes (`/plan`), verify every build with `pnpm build`, and update `docs/PROJECT_ROADMAP.md` after every completed feature or phase.
- **SEO & SSR Guardrails:** Never manually append `| מוצ׳ילר` to page `metadata.title` (`layout.tsx` provides `title.template`); never wrap primary SEO content or `<h1>` inside `<Suspense>` or `'use client'` (isolate only `useSearchParams()` in a dedicated client leaf wrapped in `<Suspense fallback={null}>`); conditionally mount header/pre-`<main>` modals only when open so modal `<h2>` tags never precede the page `<h1>` in SSR; run `pnpm audit:local` before push and `pnpm audit:seo` after deploy (`scripts/audit-site.mjs`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

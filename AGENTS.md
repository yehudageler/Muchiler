# Muchiler (`muchiler.co.il`) — Project Context & Guardrails

## On-Demand Docs (Do Not Pre-Load)
- `docs/DESIGN_SYSTEM.md` — read only for UI/CSS/motion tasks.
- `docs/CMS_ARCHITECTURE.md` — read only for Payload CMS / Supabase tasks.
- `docs/MIGRATION_RUNBOOK.md` — read only for Joomla migration / SEO cutover.
- `docs/PROJECT_ROADMAP.md` — read only when planning a new phase (completed POC history lives in `docs/CHANGELOG.md`).
- **Milestone Docs:** After completing a major feature or milestone (unless told not to touch `docs/`), briefly offer to log a summary in `docs/CHANGELOG.md` (and update `docs/PROJECT_ROADMAP.md` only if future phases changed).

## 1. Architecture & Data Layer
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS (`pnpm`, or `npx -y pnpm@latest <cmd>` if not in `$PATH`). Production-ready POC designed 1:1 for production.
- **Strict Data Layer (`src/lib/data/index.ts`, `src/types/muchiler.ts`):** Pages and components MUST call async repository functions in `src/lib/data/index.ts` — NEVER import `src/data/*.ts` directly. POC reads `src/data/*.ts`; Production swaps to Payload CMS v3 + Supabase with `ISR` + `CACHE_TAGS` (`docs/CMS_ARCHITECTURE.md`).
- **Canonical Routes:** `/`, `/countries`, `/countries/[slug]`, `/tools`, `/community`, `/muchicard`, `/muchicard/[country]`, `/accessibility`, `/privacy`, `/admin`.
- **Centralized `301` Redirects:** Handled in `src/proxy.ts` + `src/data/redirects.json` (O(1) map + legacy Joomla patterns, direct `301`, zero chains, zero DB calls). Never use `next.config.ts` `redirects()`.
- **Indexing Switch:** Default to `noindex, nofollow` across `layout.tsx`, `robots.ts`, and `X-Robots-Tag` in `src/proxy.ts` unless `ALLOW_INDEXING=true` in Production. Keep search crawlers separated from AI bots in `robots.ts`.

## 2. Muchiler UI & Domain Guardrails
- **Layout & Lego Components:** Primary mobile viewport `390x844`; 4-pillar nav (`src/data/navigation.ts`); 4-tab `BottomNav`; continuous country guides (zero accordions). Reuse the 6 locked UI components in `src/components/ui/` (`PageHeader`, `SectionBand`/`SectionHeading`, `InfoCard`/`BusinessBenefitCard`, `PhotoCard`, `ActionBanner`, `BusinessDetailSheet`, plus `CountryFlag`). Tokens live in `src/app/globals.css`.
- **Commercial & Factual Integrity (Never Break):** Never strip or alter affiliate params (`aff_id`, `aid`), coupon codes (`MUCHIBUS10`, `MUCHILER`), real business WhatsApp numbers, or factual guide content in `src/data/`. Preserve MuchiCard `"מענה בעברית"` (`whatsappLang === 'he'`) filter, calm safety warnings in `/community#warnings`, and `Grow` redirect signup flow (no credit card storage, unchecked Amendment 13 consent).

## 3. SEO, SSR & Core Web Vitals Guardrails
- **Canonical Domain:** Use `src/lib/site.ts` (`NEXT_PUBLIC_SITE_URL`) as single source of truth across `metadataBase`, `canonical`, `og:image`, `sitemap`, `robots`, and `JSON-LD`.
- **Titles & Headings:** Never append `| מוצ׳ילר` in child `metadata.title` (`layout.tsx` sets `title.template`). Never wrap primary SEO content or `<h1>` in `<Suspense>` or `'use client'` (isolate only `useSearchParams()` in a dedicated client leaf wrapped in `<Suspense fallback={null}>`). Conditionally mount header/pre-`<main>` modals only when open (no `<h2>` before `<h1>`); use `<p>` for footer column titles; keep badges outside `<h1>`.
- **Performance:** Keep page bodies, headings, and LCP images in Server Components; set `preload`, `fetchPriority="high"`, and mobile `sizes` on each page's primary LCP `<Image>`; lazy-load click-triggered overlays via `next/dynamic`; avoid passing 800+ MuchiCard items as client props; animations via `LazyMotion` + `m.*` only.
- **Audits:** Run `pnpm audit:local` before push and `pnpm audit:seo` after deploy (`scripts/audit-site.mjs`, ship with `0` errors).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Muchiler Migration Runbook v2 (Antigravity Technical Spec)

> **Audience:** Antigravity / Engineering Execution Agent.  
> **Scope:** Full migration from legacy **Joomla 1.5 + K2** (`muchiler.co.il`) to **Next.js 16 (App Router on Vercel Pro) + Payload CMS v3 + Supabase (PostgreSQL + Storage S3: public `media` + private `private-selfies`)** — clean 2-vendor stack.  
> **Companion Documents:** `docs/CMS_ARCHITECTURE.md` (CMS & data layer architecture) and `docs/Muchiler_Migration_Plan.pdf` (human-readable executive guide).

---

## Core Architecture Rules (Non-Negotiable)

1. **Track A (Country Guides & Sub-Guides): 100% Deterministic, Zero AI.** Preserve copy, headings, links, tables, embeds, and affiliate IDs verbatim via Python + Node/TypeScript.
2. **Track B (MuchiCard Benefits & Safety Warnings): Controlled AI + Deterministic Gate + Default Dual-Run.** Pre-split in Python (preserving business images & links deterministically), extract via Gemini Flash Structured Outputs with mandatory `record_type`, `evidence_quotes`, and `split_anomaly` flags, cross-verify with a second Thinking pass, and validate deterministically before any DB write.
3. **Local Execution Only:** All Python and TypeScript migration scripts live under `scripts/migration/` and run locally on macOS. Secrets live in `.env.migration` (gitignored, never committed).
4. **Idempotent DB-Backed Upserts & Namespaced `legacyId`:** Every media upload and content write must be safely re-runnable without creating duplicates (`sourceHash` on `media`, `legacyId` on content collections). Always namespace `legacyId` to prevent auto-increment collisions across Joomla tables and multi-business pages:
   - `jos_k2_items`: `k2:{id}`
   - `jos_content`: `joomla:{id}`
   - Split MuchiCard businesses / warnings: `k2:{parent_id}:{sha256_8(citySlug + normalized_name + phone)}` (never raw array index; include `citySlug` to avoid multi-city collisions) + persistent `legacy_id_map.json` across delta runs so `manual_overrides.json` never orphans.
5. **Data Privacy & Amendment 13 Hygiene:** Never import PII tables (`jos_users`, legacy contact submissions, K2 comments with emails, old signup records) into Payload, and never send any user PII to the Gemini API. Purge the raw Joomla SQL dump from local developer machines immediately after verified production cutover.

---

## Pre-Migration Codebase Prerequisites (Before Phase 0/1)

Complete these codebase updates before running any Payload media upload or Seed script:

1. **Install Payload CMS v3 (Stable) with Exact Version Pinning, Security Locks, Storage Split & `next.config.ts` Fixes:**
   - Install `payload`, `@payloadcms/richtext-lexical`, `@payloadcms/plugin-seo`, `@payloadcms/db-postgres`, and `@payloadcms/storage-s3` pinned to the **exact same stable 3.x version** (`v3.94.2+` / `v3.97+`, NOT v4 beta; no `^` caret in `package.json`, avoiding S3 adapter mismatch errors).
   - Enable `blocksAsJSON: true` on `@payloadcms/db-postgres` **before** running the very first `pnpm payload migrate`, keep tables in **`public`** schema (do NOT use `schemaName: 'payload'` on Transaction Pooler `6543`), lock PostgREST via `ENABLE ROW LEVEL SECURITY` + `REVOKE ALL ON SCHEMA public FROM anon, authenticated`, and set **`pool: { max: 2, idleTimeoutMillis: 10000 }`** at runtime.
   - Configure `@payloadcms/storage-s3` (`forcePathStyle: true`) on **Supabase Storage** with two separate buckets: public `media` (`Cache-Control: public, max-age=31536000, immutable`, periodic off-site/local backup because Supabase daily backups only cover Postgres) and private `private-selfies` (zero public URL, `admin`-only). *(Keep the stack to 2 vendors — Vercel Pro + Supabase Pro; R2 is an optional future swap only if egress ever approaches 250GB/mo.)*
   - Security hardening: **`graphQL: { disable: true }`**, query-constraint `read` access (`({ req: { user } }) => user ? true : { _status: { equals: 'published' } }`), field-level `isAdmin` on `users.roles` and `muchicard-applications` status fields, `create: isAdmin` on `muchicard-applications`, optional `growTransactionId` for manual Phase 1 logging (enforce `unique: true` in Phase 2 with Grow Webhook), `maxLoginAttempts: 5`, `lockTime: 600_000`, short `tokenExpiration`.
   - Set `versions: { drafts: true, maxPerDoc: 10 }` on long-form collections (`countries`, `articles`, `directory-items`, `benefits`) and `versions: false` on small operational collections (`partner-tools`, `hot-updates`, `safety-warnings`, `community-links`).
   - Set `disableLocalStorage: true` on `media`; configure `outputFileTracingExcludes` (`src/migrations/**`, `scripts/**`, `public/images/**`), `sharp.concurrency(1); sharp.cache(false)`, and `maxDuration = 60` on `/api/cms`.
   - Keep `unstable_cache` + `revalidateTag` (do **NOT** enable Next.js 16 `cacheComponents: true` due to known Payload v3 streaming/404 status-code quirks and `/admin` flashes).
   - Update `next.config.ts`:
     - Remove the global `turbopack.rules["*.css"]` wildcard (switch to `@tailwindcss/postcss` and scope `@import "tailwindcss";` to `src/app/(frontend)/globals.css` only) so it does not hijack Payload CSS Modules or admin tables.
     - Disable `experimental.inlineCss: true` (conflicts globally with Payload `/admin` styles).
     - Update **ISR-preserving `Content-Security-Policy`** (do NOT use per-request nonce CSP, which disables ISR): allow the **Supabase Storage CDN hostname** (`https://<project>.supabase.co`) in `img-src`, strict **`frame-src`** allowlist (`https://www.youtube-nocookie.com/embed/`, `https://www.google.com/maps/embed?`, `https://www.google.com/maps/d/embed`) + `sandbox` on `EmbedBlock`, strict `http(s)/mailto/tel` link validation in Lexical, direct `GA4` (`gtag.js`) or locked GTM (no Custom HTML tags) while removing `clarity.ms`, and keep `X-Frame-Options: DENY` / `frame-ancestors 'none'` strictly on `/admin`.
     - Move conditional `X-Robots-Tag: noindex, nofollow` (`ALLOW_INDEXING !== 'true'`) onto `/:path*` in `next.config.ts` `headers()` **before** narrowing `src/proxy.ts` `matcher`.
   - Verify a minimal standalone CLI script (`tsx`) loads `payload.config.ts` cleanly on Node 24 + Next.js 16 before writing the full seed script.

2. **Resolve Chapter Types, Editable Peru Guide, Cache Limits, API Null Guards & `<PayloadImage>`:**
   - Align `Country` / `GuideChapter` (`src/types/muchiler.ts`) and frontend components to a **single Lexical rich-text field per chapter** (supporting custom blocks `ActionCard`, `QuickLinks`, `WarningBox`, `DataTableBlock`, `EmbedBlock`) as defined in `docs/CMS_ARCHITECTURE.md`, replacing the nested `GuideSubSection[]` POC structure.
   - **Editable Peru Guide (No Hardcoded Deadlock):** Migrate Peru's upgraded POC copy into standard editable Payload `countries` Lexical chapters + `articles` (`featured: true`) so owners can edit Peru freely in `/admin`. Keep `PeruRouteMap` as an optional JSON/config add-on linked to stable `/countries/peru/[subSlug]` routes (never fragile in-page anchors).
   - Keep `articles` (`kind: 'country-subguide' | 'general-guide'`) as a **single flat Lexical `content` field** (no `chapters[]`) with an auto-generated table of contents (`StickySectionTabs`) when `>= 3` `H2` headings exist.
   - Refactor `src/lib/data/index.ts` to per-country Payload queries (`where` + tight `select` + `React.cache()`) instead of caching all 27 full guides or 800+ businesses inside a single `unstable_cache` entry (prevents exceeding Next.js's **`2MB` Data Cache limit**), add 24-card pagination (`"הצג עוד"`) on `MuchicardCountryClient`, and move **both** `GET /api/search` and `GET /api/muchicard` to server-side Postgres `pg_trgm` / `ilike` queries (`q.length >= 2`, `limit: 25–40`, WAF rate limit) with null guards (`(b.nameEn ?? "").toLowerCase()`, `(b.description ?? "").toLowerCase()`).
   - Guard `revalidateContent()` calls in `src/lib/cache.ts` with `try/catch` + `context?.disableRevalidate`, use `revalidateTag(tag, "max")` (SWR) on shared tags (no `{ expire: 0 }` / `revalidatePath` thundering herds), and restrict `POST /api/revalidate` `paths` via a route allowlist regex + rate limit.
   - In `MuchicardBenefit` (`src/types/muchiler.ts`), make potentially missing legacy fields optional (`nameEn?`, `discountBadgeEn?`, `whatsappPhone?`, `whatsappLang?`) and audit `BusinessBenefitCard`, `BusinessDetailSheet`, and search indexing so `null`/`undefined` never renders broken `wa.me/` links or empty labels.
   - Render Payload media (from Supabase Storage) via a dedicated **`<PayloadImage>`** component outputting native `<img src={card.url} srcSet="...400w, ...800w, ...1600w" sizes="..." width={...} height={...} />` from exact `media.sizes` metadata (`$0` Vercel Image Optimization + full mobile `390px` `srcSet` keeping egress ~15–30GB/mo within Supabase Pro's 250GB).

3. **Permanent ASCII Filename Hook + `sourceHash` on `media` Collection (Prevents `400 InvalidKey`):**
   - Supabase Storage S3 rejects non-ASCII characters (Hebrew), spaces, and special characters with `400 InvalidKey`.
   - Add a permanent `beforeValidate` / `beforeOperation` hook on `media` that sanitizes every filename to safe ASCII (`[a-zA-Z0-9._-]`, e.g., `k2-{legacyId}-{sha256_8}.{ext}`) while preserving the original Hebrew filename in `alt` / `originalFilename`.
   - Add `sourceHash` (`type: 'text', unique: true, index: true`) to `media` for DB-level idempotency.

4. **Full `articles` & `directory-items` Wiring (4-Template Architecture), Remote Image Patterns & Revalidation Endpoint:**
   - Implement the locked 4-template routes from `docs/CMS_ARCHITECTURE.md` (Section 3.1):
     - Dynamic country sub-guide route `src/app/countries/[slug]/[subSlug]/page.tsx` (`articles`, `kind: 'country-subguide'`).
     - Shared general guide route `src/app/guides/[slug]/page.tsx` (`articles`, `kind: 'general-guide'`).
     - Directory hub & item routes `src/app/directory/[type]/page.tsx` and `src/app/directory/[type]/[slug]/page.tsx` (`directory-items`, `type: 'chabad' | 'volunteering' | 'post'`, auto-surfaced inside `/countries/[slug]`).
   - **SEO & GSC Disposition Rule for `234` `/proffesor/*/item/*` + `113` General Articles (`347/563` legacy URLs):**
     - Keep as a live SSR page (`301` from legacy URL to canonical URL) if the page has **substantive content (`>= ~120` words or active contact info)** OR **any 16-month GSC clicks/impressions**, using the auto-unique `<title>` fallback rules in `CMS_ARCHITECTURE.md` Section 3.1 to eliminate the 239 duplicate `<title>`s.
     - Consolidate empty stubs / dead duplicates / 0-traffic obsolete pages via targeted `301` to the relevant country section or directory hub (`410` only for permanently retired URLs), avoiding Soft 404s.
   - Wire `articles` and `directory-items` into all 4 supporting places so they are not orphaned:
     1. `src/app/sitemap.ts` (emit all published `/countries/[slug]/[subSlug]`, `/guides/[slug]`, `/directory/[type]`, and `/directory/[type]/[slug]` URLs).
     2. `src/lib/data/index.ts` (`getArticleBySlug`, `getArticlesByCountry`, `getDirectoryItems`, `getDirectoryItemBySlug`, and feed both into the server-side search index `/api/search?q=...`).
     3. `src/lib/cache.ts` (add `CACHE_TAGS.articles`, `CACHE_TAGS.article(slug)`, `CACHE_TAGS.directory`, and `CACHE_TAGS.directoryType(type)`).
     4. `src/data/peru-sub-guides.ts` (replace the 13 hardcoded external `https://www.muchiler.co.il/...html` links with internal routes).
   - Add Supabase Storage CDN hostname (`https://<project>.supabase.co`) to `images.remotePatterns` in `next.config.ts` (`skipTrailingSlashRedirect: true` is already configured).
   - **Dynamic `sitemap.ts` & Bounded `generateStaticParams`:** Add `export const revalidate = 3600` and real per-URL `updatedAt` timestamps from Payload in `src/app/sitemap.ts` (replacing hardcoded `SITE_LAST_MODIFIED`). Pre-render only the top ~80–100 GSC pages in `generateStaticParams()` (preventing build-time DB pool exhaustion on Supabase Micro), leaving long-tail routes to on-demand ISR + a pre-DNS warmup script, and include crawlable footer/hub HTML links to `/directory/*` and `/guides/*`.
   - **Revalidation Endpoint (Already Implemented):** `POST /api/revalidate` already exists in `src/app/api/revalidate/route.ts` with `timingSafeEqual` protection calling `revalidateContent()` from `src/lib/cache.ts`. Do **not** recreate it — simply add route-allowlist regex validation for `paths`, rate limiting, and separate `REVALIDATE_SECRET` from migration credentials.

5. **Harden `src/proxy.ts`, Single-Generator Redirects & `next.config.ts` `headers()`:**
   - Generate redirect config from **one source of truth** (`url_master.csv` -> `scripts/migration/build_redirects.py`):
     - **Single O(1) `proxy.ts` Map (Primary):** Because Vercel Bulk Redirects executes *before* `proxy.ts` and forwards Joomla junk query params (`?Itemid=55&start=20`) by default, keep all ~600–1,000 redirects inside ONE O(1) Map in `src/proxy.ts` emitting a single clean 1-hop `301` (after `decodeURIComponent` + `NFC` + `lowercase` + trailing-slash strip + tracking-param allowlist). Only split to Bulk Redirects if Staging verifies query-param stripping works cleanly.
     - Narrow `src/proxy.ts` `matcher` to legacy patterns (`/index.php`, `*.html`, **`/media/k2/:path*`**, **`*.pdf`**, **`/Page-\d+\.html`**, **`/itemlist/:path*`**, dynamic/Hebrew fallback paths, `410` paths) **PLUS `/:path+/`** (preserves trailing-slash `301` normalization with `skipTrailingSlashRedirect: true`).
     - **Fix Existing Redirect Bugs:** Update `src/data/redirects.json` L24–25 so `/proffesor/chabad.html` -> `/directory/chabad` and `/proffesor/postoffice.html` -> `/directory/post` (NOT `/countries/peru#...`), and remove greedy `/peru/*` & `/general/*` wildcards once `url_master.csv` is loaded.
   - Move conditional `X-Robots-Tag: noindex, nofollow` (`ALLOW_INDEXING !== 'true'`) into `headers()` on `/:path*` in `next.config.ts` **before** narrowing `matcher`. **Operational note:** `headers()`, `layout.tsx` `metadata.robots`, `robots.ts`, and static routes are evaluated at **build time**, so flipping `ALLOW_INDEXING=true` at cutover **requires a Redeploy**.
   - Fix these 5 items in `src/proxy.ts`:
     1. Wrap `decodeURIComponent(pathname)` in `try/catch` (prevents HTTP 500 `URIError` on malformed bot URLs) and apply Unicode `NFC` normalization + lowercase + strip trailing slash.
     2. Add dedicated handler for `/index.php`, `/itemlist/(tag|user|date)/*`, `/Page-\d+\.html$`, `?format=feed`, `?tmpl=component`, and `/media/k2/attachments/*`: extract numeric ID via `parseInt(rawId, 10)` (handles Joomla `id=142:cusco` format) and look up namespaced key (`k2:{id}` vs `joomla:{id}`) for `301` redirect (or `410`).
     3. Replace blind `searchParams` copying with a strict **tracking Allowlist** (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `fbclid`) so Joomla junk params (`Itemid`, `start`, `tmpl`, `format`) never pollute destination URLs.
     4. Support explicit `410 Gone` responses for retired `ignore` URLs.
     5. Replace `#fragment` redirects (`/brazil/carnival/* -> /countries/brazil#carnival`, since Googlebot strips `#fragments`) with real canonical sub-guide URLs for pages with organic traffic, and review broad wildcards (`/peru/*`, `/general/*`) to avoid Soft 404s.

6. **Extend `scripts/audit-site.mjs`:**
   - Crawl **100% of `sitemap.xml` + `url_master.csv` concurrently** (not just 11 hardcoded `ROUTES`), asserting exact canonical **`origin + pathname`** (not host only).
   - Test synthetic redirect mutations (`?Itemid=99&start=10`, uppercase, trailing `/`, Hebrew percent-encoded URLs) verifying 1-hop clean `301` -> `200` and no junk params leaked.
   - Support asserting `410 Gone` responses (currently line 232 hardcodes `301`), verify `robots.txt` `Sitemap:` host, and allowlist the Supabase Storage CDN hostname for `og:image` validation (currently line 114 fails any external host).

---

## Phase 0: Source of Truth Freeze, Spreadsheet Check, DB Biopsy & Master URL Map

**Objective:** Inspect the real Joomla 1.5 dump and webroot before writing parsers, confirm clean UTF-8 Hebrew, check for MuchiCard spreadsheet shortcuts, and lock `url_master.csv`.

1. **Content Freeze / Delta Strategy & Spreadsheet Check:**
   - Coordinate a live-site editorial freeze with Muchiler, or prepare a delta query filtered by `modified >= <freeze_timestamp>` in `jos_content` and `jos_k2_items` prior to cutover.
   - **MuchiCard Shortcut Check:** Ask Muchiler owners upfront whether they already maintain an internal Excel/Google Sheet for the ~800 businesses. If an authoritative spreadsheet exists, import Track B deterministically from it and skip HTML scraping/Gemini extraction.

2. **Safe MySQL Export Instructions (Send Before Export) & Double-Encoding Repair:**
   - Send the safe PII-stripped export command to the host/owner **before** they generate the `.sql` dump (if the legacy shared host lacks SSH, schedule a 30-min screenshare or provide a temporary PHP export script):
     ```bash
     mysqldump --default-character-set=latin1 --skip-set-charset \
       --ignore-table=<db_name>.jos_users \
       --ignore-table=<db_name>.jos_k2_comments \
       --ignore-table=<db_name>.jos_session \
       --ignore-table=<db_name>.jos_contact_details \
       -r backup.sql <db_name>
     ```
     (Also add any custom legacy signup/form tables discovered on the host; transfer ONLY as an encrypted archive (`age`/GPG/zip-AES) with auto-expiry — never unencrypted WeTransfer/Drive; always use `-r`, never shell redirection `>` on Windows/PowerShell or byte-oriented `sed`/`awk`).
   - If tables are declared `latin1` while holding raw UTF-8 bytes, replace `CHARSET=latin1` with `CHARSET=utf8mb4` (never 3-byte `utf8`, which breaks 4-byte emojis) and import locally with `--default-character-set=utf8mb4`.
   - If double-encoding already exists inside `utf8` columns, repair via intermediate `latin1 -> binary -> utf8mb4` cast.
   - Back up full `images/`, `media/k2/items/src/`, `media/k2/items/cache/`, `media/k2/attachments/`, and `media/k2/galleries/` (keep PII tables out of the local working migration DB).

3. **Run Expanded DB & Webroot Biopsy Script (`scripts/migration/00_db_biopsy.py`) First:**
   - Immediately upon receiving the MySQL dump and file backup, run a read-only diagnostic reporting:
     - `SHOW CREATE TABLE jos_content;` and `SHOW CREATE TABLE jos_k2_items;` (exact `CHARSET`/collation) + **`HEX(LEFT(title, 20))` byte-pattern check** on sample Hebrew rows to verify deterministically whether the dump is clean UTF-8 or double-encoded.
     - Whether `jos_redirection` (`sh404SEF`) exists and sample rows (`oldurl` vs. `newurl`).
     - Whether `K2 Extra Fields` (`extra_fields` / `jos_k2_extra_fields*`) or `jos_k2_items.video` are populated, with sample values.
     - Whether `jos_banner` exists and maps `/component/banners/click/*` IDs to external affiliate URLs.
     - Full inventory of **all** outgoing external/affiliate domains across articles and MuchiCard pages (feeds the Phase 4 survival gate).
     - Sample HTML DOM structure of 2–3 MuchiCard pages per region (informs Phase 2 splitter profiles).
     - Counts of images in `media/k2/items/src/` vs. `media/k2/items/cache/` and `media/k2/galleries/`, Hebrew/non-ASCII filenames, files `> 4MB` (Vercel 4.5MB Serverless upload limit), and `<table>`/`<iframe>` counts in `introtext` + `fulltext`.
     - Legacy webroot directory listing (catches standalone PDFs, custom scripts, or hidden folders shared in WhatsApp groups).

4. **Lock `url_master.csv` (3-Source Triangulation):**
   - Union URLs from: (a) live crawl via Screaming Frog (if Muchiler's SEO team has a licensed export) **or** a polite local Python crawler (`scripts/migration/00_crawl_live.py`, rate-limited to ~3–5 req/s to protect the legacy Joomla server, bypassing Screaming Frog's 500-URL free cap), (b) Google Search Console 16-month export (all URLs with clicks or impressions), (c) active rows from `jos_content`, `jos_k2_items`, `jos_menu`, `jos_k2_categories`, and `jos_redirection`, plus popular PDF/map URLs under `/media/k2/attachments/`.
   - Columns: `old_url`, `legacy_id`, `http_status`, `title`, `meta_description`, `h1`, `content_type` (`country` | `sub-guide` | `muchicard` | `static` | `ignore`), `new_canonical_url`, `redirect_action` (`301` | `410`).
   - Generate redirect config via `scripts/migration/build_redirects.py`.
   - **Exit Gate:** `url_master.csv` locked with 0 unmapped GSC URLs and 0 `#fragment` destinations for traffic-bearing pages.

---

## Phase 1: Track A — Cleaning, Country Hubs vs. Sub-Guides, & Pure Lexical Builder (Zero AI)

**Objective:** Clean legacy Joomla HTML *before* scanning media (so dead 2011 decorative assets are never uploaded) and convert HTML to Lexical JSON without relying on Payload's buggy HTML converter.

1. **Heading, Hub vs. Sub-Guide, & Extra Fields Strategy:**
   - **27 Country Hubs (`countries`):** Use a human-verified `country_metadata.yaml` config for structured cheat-sheet fields (`bestSeason`, `currencyCode`, `visaSummary`, `zeroFeeAtms`, `highlights`, `whatsappGroupUrl`) and controlled grouping into 3–6 chapters (prevents messy Joomla articles from spawning 15+ mobile-breaking tabs).
   - **~`296` Flat Articles (`articles` collection):** Migrate ~`183` country sub-guides (`kind: 'country-subguide'`, `/countries/[slug]/[subSlug]`) and ~`113` general/prep articles (`kind: 'general-guide'`, `/guides/[slug]`) into a single flat `content` Lexical field (auto-TOC when `>= 3` `H2` headings exist).
   - **`234` Directory Items (`directory-items` collection):** Migrate `/proffesor/*/item/*` rows (`type: 'chabad' | 'volunteering' | 'post'`) with extracted structured contact fields (`city`, `address`, `whatsappPhone`, `email`, `websiteUrl`, `hoursOrNotes`) and flat `content` Lexical body so they render on `/directory/[type]`, `/directory/[type]/[slug]`, and automatically inside `/countries/[slug]`.
   - Merge any populated `K2 Extra Fields` or `jos_k2_items.video` identified in Phase 0 Biopsy.

2. **HTML Cleaning & Link Rewriting (`scripts/migration/01_clean_guides.py`):**
   - Concatenate `introtext + fulltext`; strip MS Word cruft (`<!-- [if gte mso ...]>`), obsolete presentational tags (`style`, `font`, empty `span`, layout-only tables, decorative 2011 gifs), while preserving semantic data tables (`<table>`) and valid embeds (`<iframe>` for YouTube / Google Maps).
   - Log every stripped Joomla plugin shortcode (`{gallery}`, `{loadposition}`, etc.) to `stripped_plugins.log`.
   - Resolve relative URLs (`peruinfo/137-cusco.html`) against each article's legacy path and preserve `<a name="...">` internal anchors before stripping HTML; rewrite all internal `muchiler.co.il` links to canonical new URLs via `url_master.csv` (including `index.php?option=com_content&id=...`, `option=com_k2&view=item&id=...`, `id=142:slug`, `Itemid`, `/index.php/` prefixes), and resolve `/component/banners/click/*` links via `jos_banner` to their true affiliate destination URLs.
   - Emit both `cleaned_html` and `cleaned_plain_text` per item (used for exact word-count parity in Phase 4).

3. **Pure Recursive DOM-to-Lexical JSON Builder (`scripts/migration/02_html_to_lexical.ts`):**
   - **Do NOT use `convertHTMLToLexical`** (known Payload v3 bugs `#17344`, `#13388`, `#17784`, `#16378`, and top-level splitting misses `<img>`/`<table>`/`<iframe>` wrapped inside `<p>` or `<div>` by TinyMCE/JCE).
   - Build a clean ~150-line recursive DOM-to-Lexical JSON walker (via JSDOM) that handles:
     - Block hoisting: recursively unwraps/hoists nested `<img>` (emitting placeholder media token resolved in Phase 3), `<table>` (preserving inline affiliate `<a href>` links inside `<td>` cells; quarantine `colspan`/`rowspan`/nested tables to `review_queue.csv`), and domain-allowlisted `<iframe>` (`EmbedBlock` — `youtube-nocookie.com/embed/`, `google.com/maps/embed?`, and `google.com/maps/d/embed` only) out of `<p>`/`<div>` containers into top-level Lexical children.
     - Standard text blocks: `p`, `h2/h3/h4` (with deterministic anchor `id`s), `ul/ol/li`, `blockquote`, inline formatting (`bold`, `italic`, `underline`), and `link` nodes (`http(s)/mailto/tel` scheme allowlist only — block `javascript:`).
     - Logical RTL hygiene: strip physical `left`/`right` alignments, assert zero leftover `.html`, `option=com_k2`, or `/component/banners/click/` links.
   - Populate `@payloadcms/plugin-seo` fields (`title` without duplicate `| מוצ׳ילר`, `description`).

---

## Phase 2: Track B — MuchiCard & Safety Warnings (Pre-Splitting, Image Preservation & Dual-Run Gemini)

**Objective:** Parse ~800 unstructured Hebrew business listings and safety warnings into verified records with zero hallucinations or lost business images. *(Skip AI extraction if Phase 0 confirms an authoritative spreadsheet exists.)*

1. **Context-Preserving Pre-Splitting (`scripts/migration/03_split_muchicard.py`):**
   - Split legacy MuchiCard pages using per-template/country rules verified in Phase 0 Biopsy, attaching `parentLegacyId`, `countrySlug`, and nearest enclosing city/region heading.
   - **Keep Asset Placeholders in Text:** Replace each business block's `<img>` and `<a href>` with `[IMG_n]` / `[LINK_n]` placeholders inside the text sent to Gemini so assets are explicitly bound per business (quarantine multi-phone/multi-image ambiguous blocks instead of risking cross-business misattribution). Rewrite any internal `muchiler.co.il` URLs inside `websiteUrl`/`reviewsUrl`.
   - **Run Automated PII Regex Redaction Before Gemini:** Strip K2 author/comment blocks and redact personal emails/private traveler phone numbers before any API call; assert **Paid zero-data-retention Gemini API tier**.
   - Assign stable composite `legacyId`: `k2:{parent_id}:{sha256_8(citySlug + normalized_name + phone)}` + persist `legacy_id_map.json` across delta runs.
   - Inject deterministic derived fields (`countrySlug`, `countryNameHe`, `categoryLabel`) in Python from fixed dictionaries—never ask Gemini to generate them.

2. **Default Dual-Run Async Extraction (`scripts/migration/04_extract_muchicard.py`):**
   - Read `GEMINI_API_KEY` from `.env.migration`. Run locally via Python `asyncio` (**5–10 concurrent requests** with per-record JSONL checkpoints; do NOT use Batch API).
   - Lock JSON Schema to `MuchicardBenefit` (`src/types/muchiler.ts`) plus mandatory verification fields:
     - `record_type`: `"benefit" | "safety_warning" | "editorial_note"` — prevents a "דיס-המלצה" safety warning from silently turning into a discount benefit card.
     - `evidence_quotes`: `{ discount_quote: string | null, exclusion_quote: string | null }` — verbatim substrings copied from the source block justifying `discountBadge` and `exclusionNote`.
     - `split_anomaly`: `"none" | "multiple_businesses" | "fragment_missing_header"`.
   - Prompt rules: zero guessing, zero invented country codes or `whatsappLang`, return `null` for missing fields, set `needs_review: true` + `review_reason` on any ambiguity.
   - **Default Dual-Run:** Run pass 1 on Gemini Flash standard and pass 2 with **Thinking enabled**; compare `record_type`, `discountBadge`, `whatsappPhone`, `couponCode`, `category`, `isKosherFriendly`, and `exclusionNote`, routing any disagreement automatically to `review_queue.csv`.

---

## Phase 3: Deterministic Media & Attachments Pipeline (Clean Assets Only)

**Objective:** Upload only media still referenced after Track A/B cleaning at original quality into Payload Media / **Supabase Storage (`media` bucket, `Cache-Control: immutable`)** with ASCII keys and DB-level idempotency, then bind integer IDs back into Lexical JSON and MuchiCard records.

1. **Clean Asset Discovery (`scripts/migration/05_scan_media.py`):**
   - Collect only active references from Phase 1 (`cleaned_html` `<img>` and `<a href="*.pdf">`), Phase 2 (MuchiCard business `source_image_path`), `jos_k2_attachments` (flagging any file `> 4MB`), `media/k2/galleries/`, and K2 item hero images.
   - **Exact K2 Hero Image Formula:** `md5("Image" + str(item_id))` (capital `I` is mandatory; `md5(item_id)` or lowercase `"image"` returns 0 matches).
   - **Source Priority:** Fetch full-quality original from `media/k2/items/src/{hash}.jpg` first; fall back to `media/k2/items/cache/{hash}_XL.jpg` (checking split subdirectories) only if `src/` is missing.
   - **Broken/External Media Triage:** Classify each referenced image as `local_found`, `local_missing`, or `external_hotlink`. Attempt safe download/re-host of live external images, and log dead 2011 links (`Photobucket`/`Imageshack`/missing) into an explicit `broken_media_waiver.csv` for Phase 4 review instead of blocking indefinitely.

2. **Controlled Upload & ID Binding (`scripts/migration/06_upload_media.ts`):**
   - Normalize every filename to safe ASCII (`k2-{legacyId}-{sha256_8}.{ext}`) before upload.
   - Check `sourceHash` in Payload `media` collection before uploading (skips duplicates across re-runs).
   - Limit concurrency to **3–5 files** (`p-limit`) with exponential backoff + jitter on `423`, `429`, `500`, `504` errors, and tune `sharp.concurrency(2)` (local CLI only; serverless `/api/cms` uses `sharp.concurrency(1)`) to avoid memory fragmentation.
   - Write incremental checkpoints to `media_map.json` (`old_path -> { mediaId, url, alt, width, height, sourceHash }`).
   - Run final Lexical & MuchiCard binder replacing placeholder media tokens with numeric `Number(mediaId)` (plus explicit `width`/`height`).
   - **Exit Gate:** 0 unresolved active media references outside acknowledged `broken_media_waiver.csv`, and 0 `InvalidKey` errors.

---

## Phase 4: Automated Python Verification Gate (Pre-DB)

**Objective:** Apply any human QA overrides (`manual_overrides.json`) and block any corrupted, incomplete, or hallucinated record before touching Postgres.

- **Guides & Partner Links Gate (`scripts/migration/07_verify_all.py`):**
  - **100% Headless Lexical Validation:** Parse **100%** of generated Lexical JSON through Payload's real `SanitizedServerEditorConfig` (`parseEditorState`) so zero malformed nodes can crash `/admin`.
  - **Partner Redirect-Loop Prevention:** Hard-fail if ANY `muchiler.co.il` legacy URL exists inside `partner-tools` / `subOffers` (prevents Day-1 `/tools` self-redirect loops in `src/data/partners-and-updates.ts`!).
  - Word count delta **`<= 1%`** between cleaned editorial text (`cleaned_plain_text`) and final Lexical JSON; emit a warning (not a hard fail) if delta vs. raw MySQL source exceeds `5%` (accounts for legitimate MS Word/shortcode stripping).
  - Heading (`H2`/`H3`), image, table, embed, and link counts match between cleaned HTML and Lexical JSON.
  - Every `upload.value` in Lexical JSON is a valid integer present in `media_map.json`.
  - Zero remaining internal `.html`, `option=com_k2`, `option=com_content`, or `/component/banners/click/` links.
  - **100% Affiliate & Partner Domain Survival:** Verify every occurrence of all affiliate/partner domains catalogued in Phase 0 Biopsy (`aid=1902994`, `aff_id=2490`, `MUCHIBUS10`, `MUCHILER`, `prf.hn`, `entrada.co.il`, `flyout.co.il`, `drive.google.com`, `wa.me/51982861802`, `pay.grow.link`, etc.) survived intact.
- **MuchiCard & Safety Gate:**
  - Every phone (digits-normalized on both sides), email, Instagram handle, and external URL returned by Gemini appears verbatim in the source block.
  - Every `evidence_quotes` substring exists verbatim in the source block, and every percentage/number in `discountBadge` appears inside `discount_quote`.
  - **Deterministic Hebrew Safety Keyword Gate:** Any source block containing `דיס-המלצה`, `אזהרה`, `להתרחק`, `סכנה`, `הונאה`, or `הטרדה` is forcibly routed to `review_queue.csv` regardless of Gemini's `record_type` label.
  - All `record_type == "safety_warning"` items routed to `review_queue.csv` / `safety-warnings` pipeline (never silently published as benefits).
  - Valid `countrySlug` and `category` enum; zero duplicate `legacyId`s.
- **Quarantine:** Any failure, `split_anomaly != "none"`, `Dual-Run` mismatch, or `needs_review == true` is excluded from import and written to `review_queue.csv` (source text side-by-side with extracted fields).

---

## Phase 5: Targeted Human QA + Persistent `manual_overrides.json`

1. **Launch-Blocking QA Scope:** Resolve 100% of `review_queue.csv` rows for the **top 5 revenue countries (`Peru, Brazil, Argentina, Colombia, Mexico`) + all `critical` safety warnings** before cutover (long-tail unresolved items may remain as hidden drafts post-cutover so client QA cannot stall launch for weeks). Record approved fixes in **`scripts/migration/manual_overrides.json`** (keyed by `legacyId`). Because overrides are applied as a deterministic patch layer in Phase 4, subsequent delta re-runs before cutover will **never overwrite** human QA fixes.
2. Re-run Phase 4 gate until `0 errors`.
3. Spot-check ~20 random auto-passed items (mix of country guides, sub-guides, and MuchiCard businesses across multiple countries) side-by-side against the live legacy site.

---

## Phase 6: Docker Rehearsal, Idempotent Staging Seed, Playwright + SEO Audit, Cutover & Rollback

1. **Local Docker Postgres Dry-Run:**
   - Rehearse the complete `08_seed_payload.ts` pipeline against a local `postgres:16-alpine` Docker container (resetting and re-running all ~1,360 records until 0 errors) before touching Supabase Staging.

2. **Hardened Staging Seed (`scripts/migration/08_seed_payload.ts`):**
   - **Data Source Boundaries:**
     - Migrated from Joomla pipeline: `media`, `countries`, `articles`, `directory-items`, `benefits`, `safety-warnings`.
     - Seeded once from curated POC TypeScript modules (`src/data/*.ts`): `partner-tools`, `community-links`, `hot-updates`, `site-settings` (currency rates, top banner, default SEO), plus initial `users`.
   - Connect to Supabase via **Direct / Session Pooler on port `5432`** (NOT Transaction Pooler port `6543`, which exhausts connections under heavy Payload writes), with `pool: { max: 5 }` to `10`.
   - Seed in strict dependency order: `media` -> `countries` -> `articles`, `directory-items`, `benefits`, `safety-warnings`, `partner-tools`, `community-links`, `hot-updates`, `site-settings`.
   - **Mandatory Drafts/Publish Flags:** Because `versions: { drafts: true }` is enabled, pass **`_status: 'published'`** in `data` on every `payload.create` and **`draft: false` + `_status: 'published'`** on every `payload.update` (otherwise all records save as hidden drafts and the live site renders empty).
   - Pass `overrideAccess: true`, `depth: 0` on lookup queries, and `context: { disableRevalidate: true }` (ensure all `afterChange`/`afterDelete` hooks exit immediately when set).
   - On completion, send a single authenticated HTTP request to `POST /api/revalidate` to refresh ISR pages and `/api/search`.

3. **Staging Audit (`ALLOW_INDEXING=false`) + Real Browser Playwright Check + `/admin` Lexical Round-Trip:**
   - **Payload `/admin` Lexical Round-Trip Check:** Once Payload is installed and seeded on Staging, open and re-save **5 representative migrated articles** (country hub, sub-guide with images, `DataTableBlock`, `EmbedBlock`, and mixed Hebrew/LTR links) inside the real `/admin` Lexical editor to confirm zero editor crashes, clean RTL rendering, and lossless round-trip saves from our custom recursive Lexical JSON builder.
   - Run extended `scripts/audit-site.mjs` across 100% of `url_master.csv` and `sitemap.xml` concurrently (batches of 10–15): verify `0` HTTP 404s, `0` redirect chains (every `301` lands directly on `200` in 1 hop, including Hebrew percent-encoded URLs and uppercase variants), proper `410` responses, and valid SSR `H1`/`Title`/`canonical`.
   - Run **Playwright browser verification** on ~30 representative Staging URLs (mobile `390x844` + desktop) checking:
     - `img.naturalWidth > 0` for all visible images (0 broken images).
     - `document.documentElement.scrollWidth <= window.innerWidth` (0 horizontal overflow from `DataTableBlock` or RTL/Lexical `#19710`).
     - Presence of live affiliate links in the final rendered DOM.

4. **Rollback Prep, DNS/Email Safety & Production Cutover:**
   - **48h prior:** Lower DNS TTL to `300` seconds. Keep legacy Joomla server running warm for at least 30 days post-launch.
   - **DNS & Email Safety:** Do **NOT** change Nameservers and do **NOT** modify `MX`, `SPF`, `DKIM`, or email records — update **only** the `@` `A` record and `www` `CNAME` to Vercel so `@muchiler.co.il` email stays uninterrupted.
   - **Cutover Checklist:**
     1. Run an automated **pre-migration `pg_dump`** in CI (30-day encrypted retention) and confirm a periodic backup of the Supabase Storage `media` bucket is configured (daily Supabase DB backups do not include Storage binaries).
     2. Remove development routes (`src/app/design-lab` and `src/components/design-lab`) and confirm `src/app/admin/page.tsx` POC stub is replaced by Payload `(payload)`.
     3. **MuchiCard Anti-Forgery & Hardening (Phase 1 Manual Flow):** Confirm client-side `downloadVipCardPng()` stays removed (Phase 1 payment reconciliation, card issuance, and email delivery remain manual by Muchiler staff; server-side auto-generation + Resend + Grow Light API/Webhook are Phase 2), flip `SHOW_DEMO_FILL` to explicit opt-in (`=== "true" && NODE_ENV !== "production"`), make selfie upload `required`, route uploads through a Turnstile-protected Server Action + magic-byte check + server `sharp` re-encode (EXIF/GPS stripped; no direct browser Signed Upload URLs), enable `wantsInsuranceQuote` email/webhook alert (per Phase 0 target), keep `growTransactionId` optional for manual admin entry (enforce `unique: true` in Phase 2 with Webhook), and verify automated `Vercel Cron` (`CRON_SECRET`) deletion of post-approval selfies (X days), abandoned `pending_payment` orphans (48-72h), and Storage-vs-DB orphan blobs + `/api/admin/selfie/[id]` `audit-logs`.
     4. Verify `src/data/partners-and-updates.ts` / `partner-tools` contain zero legacy `muchiler.co.il` URLs and GA4 `partner_click` tracking replaces `jos_banner.clicks`.
     5. Verify Vercel primary canonical domain (`www` vs. apex) matches the GSC-indexed domain 100%.
     6. Disable/remove `NEXT_PUBLIC_CLARITY_ID` (and `PocAnalytics.tsx`) in Vercel Production; align `src/app/privacy/page.tsx` retention & statutory Amendment 13 disclosures; ship direct `GA4` (`gtag.js`) or locked GTM + **Cookie Consent Banner / Consent Mode v2** defaulting to `denied` until legal sign-off.
     7. Set `ALLOW_INDEXING=true` in Vercel Production, **trigger a Redeploy**, and verify `<meta name="robots">`, `X-Robots-Tag`, and `/robots.txt` simultaneously.
     8. Switch DNS `A`/`CNAME` records (run pre-DNS warmup on top routes if ISR is cold).
     9. Run `pnpm audit:seo --url=https://www.muchiler.co.il --expect-indexable`.
     10. Purge raw Joomla SQL dump containing any PII from local machines once cutover is verified.
     11. Monitor GSC & Vercel Logs for 404s over the first 14–30 days.

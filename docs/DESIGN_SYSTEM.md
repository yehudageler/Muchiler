# Muchiler Design System (Stage 2 — Locked Visual DNA)

**Core Aesthetic:** 75% AllTrails / Airbnb clean real-product restraint + 25% authentic Muchiler backpacker DNA.
Zero AI-generic blue gradients, zero bubbly card-soup, zero emoji badges stamped over photography.

---

## 1. Color Tokens & Tailwind v4 Classes

All design tokens live in `src/app/globals.css` (`:root` + `@theme inline`). **Never hardcode hex colors inside components.**

### Surfaces & Ink
| Role | CSS Variable | Hex | Tailwind Utility |
| :--- | :--- | :--- | :--- |
| Page Canvas | `--background` | `#ffffff` | `bg-background` |
| Card / Elevated | `--card` | `#ffffff` | `bg-card`, `text-card-foreground` |
| Cool Slate Muted | `--muted` | `#f4f7fa` | `bg-muted` |
| Card Canvas Band | `--surface` | `#eaf2f8` | `bg-surface` |
| Card Meta Chip | `--surface-chip` | `#eef2f6` | `bg-surface-chip` |
| Hairline Border | `--border` | `#e2e8f0` | `border-border` |
| Card Edge Border | `--border-card` | `#d2e0ec` | `border-card-edge` |
| Heading Ink | `--heading` | `#0e2436` | `text-heading` |
| Card Micro-Elevation | `--elevation-card` | `0 1px 3px rgba(14, 36, 54, 0.04)` | `shadow-card` |
| Interactive Card Hover | `--elevation-card-hover` | `0 4px 12px ...` | `hover:shadow-card-hover` |
| Primary Ink | `--foreground` | `#14191f` | `text-foreground` |
| Secondary Ink | `--muted-foreground` | `#525e6b` | `text-muted-foreground` |

### Brand Primary (Muchiler Blue)
Use for primary CTAs, active navigation indicators, links, and section accents.
| Role | CSS Variable | Hex | Tailwind Utility |
| :--- | :--- | :--- | :--- |
| Primary | `--primary` | `#0e5a8a` | `bg-primary`, `text-primary` |
| Primary Hover | `--primary-hover` | `#0a466d` | `hover:bg-primary-hover` |
| Primary Ink | `--primary-foreground` | `#ffffff` | `text-primary-foreground` |
| Soft Tint | `--primary-soft` | `#eef5fa` | `bg-primary-soft` |
| Soft Ink | `--primary-soft-foreground` | `#0b4a73` | `text-primary-soft-foreground` |
| Soft Border | `--primary-soft-border` | `#bdd6ea` | `border-primary-soft-border` |

### Field & Nature Accent (Andes Green)
Use exclusively for field-verified signals: **recommended travel season**, **active guide status**, **'מענה בעברית'**, **cheat-sheet blocks**, and **WhatsApp / field contact CTAs**.
| Role | CSS Variable | Hex | Tailwind Utility |
| :--- | :--- | :--- | :--- |
| Nature | `--nature` | `#1b5e3f` | `bg-nature`, `text-nature` |
| Nature Hover | `--nature-hover` | `#144930` | `hover:bg-nature-hover` |
| Nature Ink | `--nature-foreground` | `#ffffff` | `text-nature-foreground` |
| Nature Soft | `--nature-soft` | `#ecf5f0` | `bg-nature-soft` |
| Nature Soft Ink | `--nature-soft-foreground` | `#154b32` | `text-nature-soft-foreground` |
| Nature Soft Border | `--nature-soft-border` | `#cde3d7` | `border-nature-soft-border` |
| Nature Deep Ink | `--nature-deep` | `#123524` | `text-nature-deep` |
| Nature Muted Ink | `--nature-muted` | `#4a6356` | `text-nature-muted` |
| WhatsApp CTA | `--whatsapp` / `--whatsapp-hover` | `#1b5e3f` / `#144930` | `bg-whatsapp`, `hover:bg-whatsapp-hover` |

### MuchiCard VIP Surface (Calm Deep Navy + Refined Gold)
Reserve for **MuchiCard membership**, VIP card previews, and club CTAs. Solid calm navy — **never** a multi-stop bright blue gradient.
| Role | CSS Variable | Hex | Tailwind Utility |
| :--- | :--- | :--- | :--- |
| VIP Surface | `--vip-surface` | `#0e2436` | `bg-vip-surface` |
| VIP Surface Mid | `--vip-surface-mid` | `#132f46` | `via-vip-surface-mid` |
| VIP Surface Deep | `--vip-surface-deep` | `#0a1b29` | `to-vip-surface-deep` |
| VIP Ink | `--vip-foreground` | `#ffffff` | `text-vip-foreground` |
| VIP Gold | `--vip-gold` | `#e8bc4a` | `bg-vip-gold`, `text-vip-gold` |
| VIP Gold Hover | `--vip-gold-hover` | `#d8ac3b` | `hover:bg-vip-gold-hover` |
| VIP Gold Ink | `--vip-gold-foreground` | `#0e2436` | `text-vip-gold-foreground` |

### Semantic Status & Legacy Aliases
- **Accent / Highlight:** `bg-accent` (`#e8bc4a`), `bg-accent-soft` (`#fdf7e6`), `text-accent-soft-foreground` (`#7a5607`), `border-accent-soft-border` (`#edd79b`).
- **Success:** `bg-success` (`#1b5e3f`), `bg-success-soft` (`#ecf5f0`).
- **Safety Warning / דיס-המלצה:** `bg-danger` (`#c42b2b`), `bg-danger-soft` (`#fdf2f2`), `text-danger-foreground` (`#961d1d`), `border-danger-soft-border` (`#f5c2c2`).
- **Legacy Banner Tokens:** `--banner-from`, `--banner-via`, `--banner-to` all map to solid `#0e2436` (`--vip-surface`), and `--banner-cta` / `--banner-cta-foreground` map to `#e8bc4a` / `#0e2436`. Prefer `bg-vip-surface` directly on new code.

---

## 2. Typography Scale

Loaded in `src/app/layout.tsx` via `next/font/google`:
- **Headings (`--font-heading` -> `Rubik`, weights `600`, `700`, `800`):** Applied automatically to `h1`, `h2`, `h3`, and `.font-heading` with `letter-spacing: -0.015em`.
- **Body & UI (`--font-sans` -> `Heebo`, weights `400`, `500`, `600`, `700`):** Default on `body`.

### Scale Guidelines
| Element | Classes | Notes |
| :--- | :--- | :--- |
| Hero H1 | `text-3xl sm:text-5xl font-extrabold leading-[1.12]` | Clean editorial scale; never exceeds 2 lines on desktop |
| Page H1 | `text-2xl sm:text-4xl font-extrabold leading-tight` | Country / MuchiCard / Tools page headers |
| Section H2 | `text-xl sm:text-2xl font-bold leading-snug` | Pair with a short muted subtitle or inline action link |
| Card / Subhead H3 | `text-base sm:text-lg font-bold leading-snug` | Clean bare typography below photos |
| Body Copy & Card Descriptions | `text-sm sm:text-base leading-relaxed text-foreground` | Minimum `text-sm` (`14px`) for all card descriptions, subtitles, and perks |
| Metadata / Captions | `text-xs font-medium text-muted-foreground` | Strictly for dates, breadcrumbs, and kept highlight badges |

> **Production Font Upgrade Note:** For the full commercial production launch, swap `--font-heading` from Google `Rubik` to a licensed **AlefAlefAlef** Hebrew display typeface (e.g., `Ploni` or `Almoni Neue`) via `next/font/local` — zero component CSS changes required.

---

## 3. Component & Layout Rules (Anti-AI Standards)

1. **Borderless Photography Cards (Airbnb / AllTrails pattern):**
   - Destination and guide cards use a clean `rounded-xl overflow-hidden aspect-[4/3]` (or `aspect-[3/2]`) image with **bare typography directly underneath** (title, 1-line region/season metadata).
   - Do **not** wrap photo cards in thick bordered white boxes with drop shadows and 4 nested badges.
2. **Clean Photography — Zero Clutter:**
   - **ZERO emoji flags** (`🇵🇪`, `🇧🇷`) or floating sticker badges on top of photos.
   - When placing text over a hero image, use a single subtle dark scrim (`bg-gradient-to-t from-black/65 via-black/25 to-black/15`) purely for WCAG legibility — never blue/purple AI gradient washes.
3. **Restrained Geometry (`8px` / `12px`):**
   - `rounded-lg` (`8px`): Buttons, inputs, search bars, dropdown triggers, filter chips, menu items, inline tags.
   - `rounded-xl` (`12px`): Photography frames, content cards, dropdown panels, dialogs/modals.
   - Avoid bubbly `rounded-2xl` / `rounded-3xl` boxes and `rounded-full` pill buttons (reserve `rounded-full` strictly for tiny status dots or circular avatars).
4. **Never White-on-White (Content-Driven Surface Pairing & Page Headers):**
   - **Page Headers:** Content hubs (`/community`, `/tools`, `/countries`, `/accessibility`, `/privacy`) use clean white headers (`bg-background`) with sharp dark typography; destination guides (`/` and `/countries/[slug]`) lead with real photography; and `bg-vip-surface` (`#0e2436`) is reserved strictly for `/muchicard` club headers and the global dark footer.
   - White cards (`bg-card` + `border-card-edge` + `shadow-card`) must **ALWAYS** sit on `bg-surface` (`#f4f7fa`), never directly on `bg-background` (`#ffffff`).
   - Reserve `bg-background` (`#ffffff`) for page headers, borderless photography grids (`/` destinations, `/countries`, `/community#guides`), open editorial prose, and `divide-y` divided lists, separated from `bg-surface` sections by `1px` `border-border` hairlines.
   - Use generous whitespace (`py-10 sm:py-14`, `gap-5 sm:gap-6`) and keep mobile `390x844` scannable with zero horizontal overflow.
5. **Standard Info-Card Anatomy (RTL):**
   - Use uniform `1px` borders (`border-card-edge`, `overflow-hidden`) with zero thick side stripes (`border-s-4` / `border-s-[3px]`) wrapping rounded corners.
   - **Header Strip / Eyebrow:** Structured compact top bar (`border-b border-card-edge/70 bg-surface/55 px-4 py-2.5 sm:px-5`) anchored to `inline-start` (right in RTL — avoid `justify-between` scattering), pairing a `bg-surface-chip` (`#eef2f6`) `MapPin` location chip (`lucide-react` `h-3.5 w-3.5`) with quiet status metadata, never repeating words already in the title.
   - **Core:** Compact body (`space-y-1.5 px-4 py-3.5 sm:px-5 sm:py-4`) with crisp `h3` (`font-heading text-base font-bold leading-snug text-foreground`) + readable body (`text-sm leading-relaxed text-foreground/90`, never faded `text-muted-foreground` for main card copy) and `<bdi dir="ltr">` around inline Latin names/dates so RTL punctuation stays clean.
   - **Optional Footer:** Only when a CTA, coupon, or link exists, separated by `border-t border-border/80 pt-3`.
6. **3-Tier Severity Ladder & Page Rhythm:**
   - **Tier 0 (Neutral Info Card):** `bg-card`, `border-card-edge`, `shadow-card`, neutral/primary icon.
   - **Tier 1 (Caution / Dis-recommendation):** Uniform `1px` `border-card-edge` white card (`bg-card shadow-card overflow-hidden`) with a compact `bg-surface/55` header strip containing a `bg-surface-chip` (`#eef2f6`) `MapPin` location chip and quiet amber `AlertTriangle` (`text-accent-soft-foreground`) status label.
   - **Tier 2 (Critical / Life-Safety):** Breaks out of the regular grid into a full-width featured alert block with a uniform `1px` `border-danger/35` frame (`bg-card shadow-card overflow-hidden`), tinted `bg-danger-soft/75` header strip, solid `bg-danger text-white` `ShieldAlert` badge, `"סכנת חיים · אזהרה קריטית"` label, and clean location chip.
   - **Layout Variety:** Text-heavy pages mix at least 2 of 3 patterns (Featured Callout, Scannable Card Grid on `bg-surface`, Editorial Divided List on `bg-background`) rather than repeating identical 2-column grids back to back.
7. **Brand Logo Usage:**
   - Always render the real transparent WebP logo `<img src="/images/muchiler-logo.webp" alt="מוצ׳ילר" />` directly on clean white (`bg-white`) or cool slate (`bg-muted` / `bg-surface`) surfaces — or inside a clean `bg-white` badge plate when placed on the dark `bg-vip-surface` footer.

### 3.1 The 6 Locked UI Lego Components (`src/components/ui/`)
All pages assemble from 6 locked building blocks (plus `CountryFlag` SVG flags in `src/components/ui/country-flag.tsx`):
1. **`PageHeader` (`src/components/ui/page-header.tsx`):** 3 variants — `muchicard-hub` (Navy VIP hero + mobile card + desktop VIP pass preview), `muchicard-country` (sticky white bar with `→` back link, `<CountryFlag>`, `<h1>`, single search toggle, and single category chip strip), and `country-guide` (clean photo Hero + Andes Green soft cheat-sheet card below on mobile / side on desktop + blue underline tab bar).
2. **`SectionBand` & `SectionHeading` (`src/components/ui/section-band.tsx`):** Alternates `#ffffff` and `#eaf2f8` (`bg-surface`) with `border-t border-card-edge` (`#d2e0ec`), `max-w-6xl` container, and consistent heading + optional `endSlot` / `ChevronLeft` link.
3. **`InfoCard` & `BusinessBenefitCard` (`src/components/ui/info-card.tsx`):** `InfoCard` implements the 3-tier guide ladder (`neutral`, `caution`, `danger`) with uniform `1px` borders; `BusinessBenefitCard` renders the clickable MuchiCard list card (`84×84` image/icon start, title + `✓ עברית` center, `36×36` `#eef5fa` `ChevronLeft` box end, and full-width gold discount strip at bottom).
4. **`PhotoCard` (`src/components/ui/photo-card.tsx`):** Borderless `aspect-[4/3]` `rounded-xl` image + bare bold title and muted subtitle underneath (`2` cols mobile, `4` cols desktop).
5. **`ActionBanner` (`src/components/ui/action-banner.tsx`):** `vip` variant (`bg-vip-surface` + `bg-vip-gold` primary button + dark-glass secondary) and `community` variant (`bg-nature` + white full-width WhatsApp button).
6. **`BusinessDetailSheet` (`src/components/ui/business-detail-sheet.tsx`):** Native `<dialog>` Bottom Sheet on mobile / centered `max-w-lg` modal on desktop, conditionally mounted when open, with conditional photo, copyable address, flexible vertical gold discount box (`1–4+` lines + coupon copy), flexible trust links, and sticky WhatsApp/website footer.

### 3.2 Global Navigation & Footer Rules
- **`SiteHeader`:** Sticky `bg-background/95` (`border-card-edge`), logo on start, 4 clean desktop dropdowns (`ChevronDown` only), search button (`חיפוש...`) + navy-gold `הצטרפות למוצ׳יקארד` CTA (consistent across all desktop routes), and single mobile hamburger (global search hidden on mobile `/muchicard*` and `/countries` to avoid duplicate search).
- **`BottomNav`:** 4 equal tabs (`מדינות`, `שירותים`, `קהילה`, `מוצ׳יקארד`) at `text-xs` (`12px` floor), active tab highlighted with `bg-primary-soft text-primary font-bold rounded-lg`.
- **`MobileMenuDrawer`:** Full-width white overlay with instant search trigger, `דף הבית`, 4 collapsed-by-default semantic accordions with hint subtitles and SVG `<CountryFlag>` grid, quiet utility links (`אודות · צור קשר · קבוצות וואטסאפ`), and sticky VIP mini-card footer.
- **`SiteFooter`:** Dark `bg-vip-surface`, `muchiler-logo.webp` on `bg-white rounded-lg` plate, 4 RTL columns (`<p>` titles for SEO), WhatsApp + Instagram links, and legal row.

---

## 4. Hebrew RTL Discipline

- Root element is `<html lang="he" dir="rtl">`.
- Use **logical CSS properties exclusively**: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`. Never use `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`.
- Flip directional icons (`ArrowLeft`, `ArrowRight`, `ChevronLeft`, `ChevronRight`) with `rtl:rotate-180` where appropriate.
- Wrap inherently LTR strings (phone numbers, `₪149`, coupon codes like `MUCHIBUS10`, keyboard shortcuts `⌘K`, English passport names) in `dir="ltr"`.

---

## 5. Stage 3 & 4 Motion, Bidi & Layout Craft

- **Global Motion Wrapper (`src/components/motion/MotionPrimitives.tsx`):** Wrap the app root in `<MotionProvider>` (`<MotionConfig reducedMotion="user">`, `LazyMotion features={domAnimation} strict`) so every `m.*` transition honors `prefers-reduced-motion` without loading `domMax`.
- **Shared Motion Constants:**
  - `SPRING_SNAPPY` (`{ type: "spring", stiffness: 420, damping: 32 }`) for interactive confirmations and SVG stop halo spring.
  - `EASE_OUT` (`[0.22, 1, 0.36, 1]`) for scroll reveals (`FadeInSection`), dropdown panels, and state swaps.
- **CSS-First System Motion (`src/app/globals.css` & `src/lib/dialog-motion.ts`):**
  - **Top-Layer Dialogs & Bottom Sheets (`.muchiler-dialog` / `.muchiler-sheet`):** Pure CSS `@starting-style` + `transition-behavior: allow-discrete` + `overlay` paired with `closeDialogSmoothly(dialog)` (`data-closing`, `cancel` prevention, `Promise.allSettled` on `getAnimations`) for smooth mobile sheet slide-up and desktop scale across Chrome, Safari, and Firefox.
  - **RTL Sliding Indicators (`StickySectionTabs`, `BottomNav`):** Physical `left: 0` + measured `translate3d(x, 0, 0)` (transition disabled on initial/inactive-to-active mount; horizontal `scroller.scrollTo` on `StickySectionTabs` without hijacking vertical scroll).
  - **Tactile Copy & RTL Directional Nudge:** `CopyFeedbackIcon` (`m.span` inside a fixed `h-3.5 w-3.5` box) and `group-hover:-translate-x-0.5 motion-reduce:transform-none` on `ChevronLeft` CTAs.
- **Signature Moments (Selective & Compositor-Only):**
  - **Homepage Hero Parallax (`md+` only):** `.hero-parallax-section` (`view-timeline`) + `.hero-parallax-img` (`scale(1.12)` + `translateY(0 -> 24px)`, `overflow-clip`) under `@supports ((animation-timeline: view()) and (animation-range: entry))`.
  - **Live Field Dot (`.live-dot-pulse`):** 3-cycle (`3.6s < 5s` WCAG 2.2.2) subtle ring pulse on the homepage updates strip.
  - **VIP Gold Sheen (`.vip-sheen`, `.vip-sheen-mobile-md`, `.vip-sheen-mobile-lg`, `.vip-sheen-layer` + `VipSheenTrigger`):** Separate `vip-sheen-enter` and `vip-sheen-hover` `@keyframes` so one-time entry sweep and desktop `:hover` re-trigger cleanly.
  - **Peru Route Map (`PeruRouteMap.tsx`):** `pathLength` draw on solid matched paths (`useReducedMotion()` checked explicitly to skip under reduced motion), compositor-only `scale` halo on fixed `r={11.5}`, and `AnimatePresence` stop card swap.
- **Bidi Isolation (`<Bdi>`):** Always wrap `+` counts (`800+`, `85+`), prices (`₪149`), phone numbers, transaction IDs, and coupon codes in `<Bdi>` (`<bdi dir="ltr" className="tabular-nums">`) so trailing symbols never flip to the wrong side in Hebrew RTL sentences.
- **Trailing-Edge Scroll Fade in RTL (`.scroll-fade-end`):** Horizontal scroll strips fade strictly on the trailing edge (`inline-end` / left edge in RTL) and never blur the active `inline-start` tab on the right; disable fade on `lg+` viewports via `.scroll-fade-end-mobile-only`.
- **Hebrew UI Text Floor & Primary CTA Discipline:** Never use sub-`12px` (`text-[11px]` or smaller) for Hebrew labels, metadata, or captions — `text-xs` (`12px`) is reserved strictly for dates, breadcrumbs, and kept highlight badges, while all card descriptions, subtitles, perks, primary CTAs, nav triggers, and filter controls stay at `text-sm` (`14px`) or larger with `min-h-11 sm:min-h-10` mobile tap targets (`w-full sm:w-auto` for stacked mobile actions).
- **Badge Discipline:** Keep colored badge pills strictly for genuine discounts/perks (`10%`, `14%`, `חינם לחברי מוצ׳יקארד`, MuchiCard `discountBadge`), urgency (`24/7`), or safety danger (`חירום ובטיחות`, `אזהרה קריטית`, `warning` action cards). Render all other metadata (seasons, categories, agent info, non-critical advisories) as clean inline text without box/pill chrome.
- **One Primary CTA per Area:** Each section or action cluster presents a single primary filled button (`bg-primary`, `bg-nature`, or `bg-vip-surface`/`bg-vip-gold`), while secondary actions render as clean text links with directional arrows (`ArrowRight` / `ExternalLink`).
- **Stage 4 Polish (`y=0` Hero, Collapsible Mobile Filters & `next/image`):** On `/` only, the full-bleed hero extends to `y=0` behind a frosted header (`bg-white/75 backdrop-blur-md border-transparent`) transitioning to solid `bg-white/95` on scroll; on `/muchicard`, Row 2 country chips collapse smoothly on mobile scroll-down to maximize card visibility; all local photos use `next/image` (WebP/AVIF + `priority` on hero LCP).

---

## 6. Rules to Never Break (חוקי ברזל)

1. **Strict Hebrew RTL & Bidi Hygiene:** Never remove `lang="he" dir="rtl"` on `<html>`, never replace logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) with physical `ml-`/`mr-`/`left-`/`right-`, always wrap `+` counts, prices, phone numbers, and coupon codes in `<Bdi>`, and never drop Hebrew UI copy below `12px` (`text-xs`).
2. **Locked Brand Palette Only:** All colors must reference tokens in `src/app/globals.css`. Never hardcode hex values in components, and never introduce generic AI purple/neon gradients.
3. **Zero Unauthorized Changes to Commercial Links or Facts:** Preserve 100% of affiliate/partner URLs and codes (`aff_id=2490`, `aid=1902994`, `MUCHIBUS10`, `MUCHILER`, `wa.me/51914348828`), real business WhatsApp numbers, and factual guide content. Never invent fake businesses or placeholder numbers in the POC.
4. **Mobile-First Above-the-Fold Discipline (`390x844`):** Maintain zero horizontal overflow on mobile and keep the first benefit card visible above the fold on `/muchicard` and `/muchicard/[country]` (keep disclosures and warning summaries compact by default).

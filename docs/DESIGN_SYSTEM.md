# Muchiler Design System (Locked Visual DNA)

**Core Aesthetic:** 75% AllTrails / Airbnb clean real-product restraint + 25% authentic Muchiler backpacker DNA.
Zero AI-generic blue/purple gradients, zero bubbly card-soup, zero emoji badges stamped over photography.

---

## 1. Semantic Token Intent (`src/app/globals.css`)

All color, surface, border, and elevation tokens are defined once in `src/app/globals.css` (`:root` + `@theme inline`). **Never hardcode hex colors inside components — read exact token names from `globals.css`.**

- **Page Canvas vs Surface Bands:** Alternate `bg-background` (headers, borderless photo grids, editorial prose, `divide-y` lists) with `bg-surface` (card bands separated by `1px` `border-border` / `border-card-edge`). White cards (`bg-card` + `border-card-edge` + `shadow-card`) must **always** sit on `bg-surface`, never directly on `bg-background`. Use `bg-surface-chip` for subtle inline chips and `text-heading` / `text-foreground` / `text-muted-foreground` (`#47515e` contrast floor; `--nature-muted: #3d5448`) for ink hierarchy. Use `.hero-scrim` / `.image-scrim` behind text over photography.
- **Brand Primary (`primary`, `primary-soft`):** Muchiler Blue — primary CTAs, active nav indicators (`aria-current="page"`), links, and section accents.
- **Field & Nature (`nature`, `nature-soft`, `whatsapp`):** Andes Green — strictly for field-verified signals: **recommended travel season**, **active guide status**, **`מענה בעברית`**, **country cheat-sheet blocks**, and **WhatsApp / field contact CTAs**.
- **MuchiCard Surface (`vip-surface`, `vip-gold`):** Calm solid deep navy + refined gold — reserved strictly for **MuchiCard headers/banners, card previews, and the global dark footer** (always dark `#0e2436` ink on gold `#e8bc4a` buttons, never white on gold; avoid the word `"VIP"` in Hebrew user-facing copy in favor of `"מועדון ההטבות של מוצ׳ילר"` / `"מועדון מוצ׳יקארד"`). Never use bright multi-stop blue gradients.
- **Semantic Status:** `accent` / `accent-soft` (highlights, caution icon), `success` / `success-soft`, and `danger` / `danger-soft` (critical safety warnings / `דיס-המלצה`).

---

## 2. Typography Scale

Loaded via `next/font/google` in `src/app/layout.tsx`: **`Rubik`** (`600/700/800`, `--font-heading`, `letter-spacing: -0.015em`) for `h1`–`h3`/`.font-heading`, and **`Heebo`** (`400/500/600/700`, `--font-sans`) for body/UI.

| Element | Classes | Notes |
| :--- | :--- | :--- |
| Hero H1 | `text-3xl sm:text-5xl font-extrabold leading-[1.12]` | Max 2 lines on desktop |
| Page H1 | `text-2xl sm:text-4xl font-extrabold leading-tight` | Country / MuchiCard / Tools headers |
| Section H2 | `text-xl sm:text-2xl font-bold leading-snug` | Pair with short subtitle or inline action link |
| Card / Subhead H3 | `text-base sm:text-lg font-bold leading-snug` | Bare typography below photos |
| Guide Prose | `max-w-[68ch] text-base sm:text-[17px] leading-[1.75]` | Comfortable reading measure without altering verbatim guide text |
| Body & Card Descriptions | `text-sm sm:text-base leading-relaxed text-foreground` | **`14px` (`text-sm`) floor** for all card copy, perks, nav, CTAs |
| Metadata / Labels (`--text-meta`) | `text-sm font-medium text-muted-foreground` | **`14px` (`0.875rem`) floor** for functional metadata/labels; `text-xs` (`12px`) only for compact mobile bottom-nav tabs |

> **Copy Hygiene:** Never use em-dashes (`—`) or en-dashes (`–`) in Hebrew user-facing copy (use regular hyphens `-`, commas, or periods). Use `"27 יעדים"` consistently (includes Antarctica). Keep all `27/27` destination SVG flags defined in `src/components/ui/country-flag.tsx`.

> **Production Font Upgrade:** Swap `--font-heading` from Google `Rubik` to a licensed **AlefAlefAlef** display typeface (`Ploni` / `Almoni Neue`) via `next/font/local` with zero component CSS changes.

---

## 3. Anti-AI Visual & Layout Standards

1. **Borderless Photography Cards:** `rounded-xl overflow-hidden aspect-[4/3]` (or `3/2`) with **bare typography underneath** — never wrap photo cards in thick bordered boxes with nested badges.
2. **Clean Photography:** **Zero emoji flags** (`🇵🇪`, `🇧🇷`) or floating sticker badges on photos. For text over heroes, use a single dark scrim (`bg-gradient-to-t from-black/65 via-black/25 to-black/15`) purely for WCAG contrast.
3. **Restrained Geometry:** `rounded-lg` (`8px`) for buttons, inputs, search bars, chips, tags, menu items; `rounded-xl` (`12px`) for photo frames, cards, panels, dialogs. Avoid `rounded-2xl`/`3xl` boxes and `rounded-full` pills (dots/avatars only).
4. **Content-Driven Headers & Whitespace:** Content hubs (`/community`, `/tools`, `/countries`, `/accessibility`, `/privacy`) use clean `bg-background` headers; `/` and `/countries/[slug]` lead with photography (`/` hero extends to `y=0` behind a frosted header `bg-white/75 backdrop-blur-md` transitioning to `bg-white/95` on scroll); `/muchicard` uses `bg-vip-surface`. Keep generous rhythm (`py-10 sm:py-14`, `gap-5 sm:gap-6`).
5. **Info-Card Anatomy & 3-Tier Severity Ladder:**
   - Uniform `1px` border (`border-card-edge`, `overflow-hidden`) — zero thick side stripes (`border-s-4`).
   - Top bar (`border-b border-card-edge/70 bg-surface/55 px-4 py-2.5 sm:px-5`) anchored to `inline-start` (avoid `justify-between` scattering), pairing a `bg-surface-chip` `MapPin` location chip (`h-3.5 w-3.5`) with quiet status metadata (never repeating title words). Body: `h3` + `text-sm text-foreground/90`; optional footer separated by `border-t border-border/80 pt-3`.
   - **Tier 0 (Neutral):** `bg-card`, `border-card-edge`, `shadow-card`, neutral/primary icon.
   - **Tier 1 (Caution / `דיס-המלצה`):** Same white card + `bg-surface/55` header strip with quiet amber `AlertTriangle` (`text-accent-soft-foreground`).
   - **Tier 2 (Critical / Life-Safety):** Full-width featured block breaking out of grid, `border-danger/35`, `bg-danger-soft/75` header strip, solid `bg-danger text-white` `ShieldAlert` badge + `"סכנת חיים · אזהרה קריטית"`.
   - Mix at least 2 of 3 patterns on text-heavy pages (Featured Callout, Card Grid on `bg-surface`, Editorial Divided List on `bg-background`).
6. **Badge & CTA Discipline:** Colored badge pills strictly for genuine discounts/perks (`10%`, `14%`, `חינם לחברי מוצ׳יקארד`, `discountBadge`), urgency (`24/7`, shown once per card), or safety danger (`חירום ובטיחות`, `אזהרה קריטית`). Render all other metadata as plain inline text. Keep **one primary filled CTA per area** (`bg-primary`, `bg-nature`, or `bg-vip-surface`/`bg-vip-gold`); secondary actions use clean text links with directional arrows.
7. **Editorial Restraint with a Clear Focal Anchor (Anti-Card-itis):**
   - **Warm Neutral Surface:** `bg-surface` uses warm stone (`#f6f5f1`) + `border-card-edge` (`#e4e0d6`) instead of icy blue.
   - **Unified Bento vs. Open Divided Lists:** Group flagship services into unified architectural Bento frames (`gap-px bg-card-edge rounded-xl/2xl`) instead of scattered floating white boxes; keep secondary tools, field dispatches, contact rows, and trust pillars open on the canvas with hairline `divide-y` / `border-t` dividers.
   - **Every Borderless Row Needs a Focal Anchor:** When stripping boxes, keep one unmistakable visual anchor per column/row (oversized tabular metrics like `0%` / `15+`, `<CountryFlag>` SVGs, real brand marks, or a soft-tinted brand icon chip + short action label next to `ChevronLeft`) so minimalism feels confident rather than dry.
   - **Clean Hover & Utility Clarity:** On white Bento cells or open rows, highlight the title (`text-primary` / `text-nature`) and nudge `ChevronLeft` (`-translate-x-0.5`/`-1`) without tinting white cells in warm beige or icy blue. Keep interactive utilities like `CurrencyCalculator` crisp and light (reserving dark `bg-vip-surface` + `vip-gold` exclusively for MuchiCard VIP).
8. **Brand Logo:** Render `<img src="/images/muchiler-logo.webp" alt="מוצ׳ילר" />` on `bg-white` / `bg-surface` / `bg-muted`, or inside a `bg-white rounded-lg` plate on the dark `bg-vip-surface` footer.

### 3.1 The 6 Locked UI Lego Components (`src/components/ui/`)
Assemble all pages from these 6 blocks (plus SVG `<CountryFlag>` in `country-flag.tsx`):
1. **`PageHeader` (`page-header.tsx`):** `muchicard-hub` (Navy VIP hero + mobile card + desktop VIP pass preview), `muchicard-country` (sticky white bar with `→` back link, `<CountryFlag>`, `<h1>`, single search toggle, single category strip), and `country-guide` (photo Hero + Andes Green soft cheat-sheet + blue underline tabs).
2. **`SectionBand` & `SectionHeading` (`section-band.tsx`):** Alternates `bg-background` and `bg-surface` with `border-t border-card-edge`, `max-w-6xl`, consistent heading + optional `endSlot` / `ChevronLeft` link.
3. **`InfoCard` & `BusinessBenefitCard` (`info-card.tsx`):** 3-tier guide ladder (`neutral`, `caution`, `danger`) and clickable MuchiCard list card (`84×84` start media/icon, title + `✓ עברית` center, `36×36` `ChevronLeft` end box, full-width gold discount strip).
4. **`PhotoCard` (`photo-card.tsx`):** Borderless `aspect-[4/3]` `rounded-xl` image + bare bold title & muted subtitle (`2` cols mobile, `4` cols desktop).
5. **`ActionBanner` (`action-banner.tsx`):** `vip` (`bg-vip-surface` + `bg-vip-gold` CTA + dark-glass secondary) and `community` (`bg-nature` + white full-width WhatsApp button).
6. **`BusinessDetailSheet` (`business-detail-sheet.tsx`):** Native `<dialog>` Bottom Sheet on mobile / centered `max-w-lg` modal on desktop, conditionally mounted when open, with conditional photo, copyable address, flexible gold discount box (`1–4+` lines + coupon copy), trust links, and sticky WhatsApp/website footer.

### 3.2 Global Navigation & Footer
- **`SiteHeader`:** Sticky `bg-background/95` (`border-card-edge`), logo on start, 4 desktop dropdowns (`ChevronDown`), search trigger + navy-gold `הצטרפות למוצ׳יקארד` CTA, single mobile hamburger (global search hidden on mobile `/muchicard*` and `/countries` to avoid duplicate search).
- **`BottomNav`:** 4 equal tabs (`מדינות`, `שירותים`, `קהילה`, `מוצ׳יקארד`) at `text-xs`, active state `bg-primary-soft text-primary font-bold rounded-lg`.
- **`MobileMenuDrawer`:** Full-width overlay with instant search trigger, `דף הבית`, 4 collapsed-by-default accordions with `<CountryFlag>` grid, quiet utility links, sticky VIP mini-card footer.
- **`SiteFooter`:** Dark `bg-vip-surface`, logo on `bg-white rounded-lg` plate, 4 RTL columns (`<p>` titles for SEO), WhatsApp + Instagram links, legal row.

---

## 4. Hebrew RTL, Bidi & Mobile-First Discipline

- Root `<html lang="he" dir="rtl">`. Use **logical CSS properties exclusively** (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`) — never `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-`/`text-left`/`text-right`. Flip directional icons with `rtl:rotate-180` where needed.
- **Bidi Isolation (`<Bdi>`):** Wrap `+` counts (`800+`, `85+`), prices (`₪149`), phone numbers, transaction IDs, coupon codes (`MUCHIBUS10`), keyboard shortcuts (`⌘K`), and inline Latin names/dates in `<Bdi>` (`<bdi dir="ltr" className="tabular-nums">`).
- **Mobile Ergonomics (`390x844`):** Zero horizontal overflow; `min-h-11 sm:min-h-10` tap targets (`w-full sm:w-auto` for stacked mobile actions); keep the first benefit card visible above the fold on `/muchicard` and `/muchicard/[country]` (collapsible Row 2 country chips on mobile scroll-down).
- **Trailing Scroll Fade (`.scroll-fade-end`):** Fade strictly on `inline-end` (left edge in RTL), never on active `inline-start`; disable on `lg+` via `.scroll-fade-end-mobile-only`.

---

## 5. Motion Craft (CSS-First & Compositor-Only)

- **Root Wrapper (`src/components/motion/MotionPrimitives.tsx`):** `<MotionProvider>` (`<MotionConfig reducedMotion="user">`, `LazyMotion features={domAnimation} strict`) — use `m.*` only (never `domMax`).
- **Constants:** `SPRING_SNAPPY` (`stiffness: 420, damping: 32`) for confirmations/SVG halos; `EASE_OUT` (`[0.22, 1, 0.36, 1]`) for reveals (`FadeInSection`), dropdowns, state swaps.
- **System Motion (`globals.css` + `src/lib/dialog-motion.ts`):**
  - Top-layer dialogs/sheets (`.muchiler-dialog`, `.muchiler-sheet`): CSS `@starting-style` + `transition-behavior: allow-discrete` + `overlay` paired with `closeDialogSmoothly(dialog)`.
  - RTL sliding indicators (`StickySectionTabs`, `BottomNav`): physical `left: 0` + measured `translate3d(x, 0, 0)` (no transition on initial mount; horizontal `scroller.scrollTo` only).
  - Tactile copy (`CopyFeedbackIcon` in fixed `h-3.5 w-3.5` box) and `group-hover:-translate-x-0.5 motion-reduce:transform-none` on `ChevronLeft` CTAs.
- **Signature Moments (Selective, Compositor-Only):** Homepage Hero Parallax (`md+`, CSS `view-timeline` under `@supports`), Live Field Dot (`.live-dot-pulse`, 3 cycles / `3.6s < 5s` WCAG 2.2.2), VIP Gold Sheen (`.vip-sheen*` + `VipSheenTrigger`), and `PeruRouteMap.tsx` (`pathLength` with `useReducedMotion()`, `scale` halo on fixed `r={11.5}`, `AnimatePresence` stop card).

---

## 6. Commercial & Factual Iron Rule

Preserve 100% of affiliate/partner URLs and codes (`aff_id=2490`, `aid=1902994`, `MUCHIBUS10`, `MUCHILER`, `wa.me/51914348828`), real business WhatsApp numbers, and factual guide content. Never invent fake businesses or placeholder numbers in the POC.

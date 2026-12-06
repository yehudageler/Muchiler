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
| Warm Stone Band | `--muted` | `#f6f5f2` | `bg-muted` |
| Hairline Border | `--border` | `#e6e3dc` | `border-border` |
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

### Field & Nature Accent (Andes Green)
Use exclusively for field-verified signals: **recommended travel season**, **active guide status**, **'מענה בעברית'**, and **WhatsApp / field contact CTAs**.
| Role | CSS Variable | Hex | Tailwind Utility |
| :--- | :--- | :--- | :--- |
| Nature | `--nature` | `#1b5e3f` | `bg-nature`, `text-nature` |
| Nature Hover | `--nature-hover` | `#144930` | `hover:bg-nature-hover` |
| Nature Ink | `--nature-foreground` | `#ffffff` | `text-nature-foreground` |
| Nature Soft | `--nature-soft` | `#ecf5f0` | `bg-nature-soft` |
| Nature Soft Ink | `--nature-soft-foreground` | `#154b32` | `text-nature-soft-foreground` |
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
- **Safety Warning / דיס-המלצה:** `bg-danger` (`#c42b2b`), `bg-danger-soft` (`#fdf2f2`), `text-danger-foreground` (`#961d1d`).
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
4. **Section Rhythm & Hairlines:**
   - Alternate crisp white bands (`bg-background`) with warm stone bands (`bg-muted` `#f6f5f2`) separated by `1px` `border-border` hairlines instead of boxing every element in cards.
   - Use generous whitespace (`py-10 sm:py-14`, `gap-5 sm:gap-6`) and keep mobile `390x844` scannable with zero horizontal overflow.
5. **Brand Logo Usage:**
   - Always render the real transparent WebP logo `<img src="/images/muchiler-logo.webp" alt="מוצ׳ילר" />` directly on clean white (`bg-white`) or warm stone (`bg-muted`) surfaces — never inside a colored box or border.

---

## 4. Hebrew RTL Discipline

- Root element is `<html lang="he" dir="rtl">`.
- Use **logical CSS properties exclusively**: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`. Never use `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`.
- Flip directional icons (`ArrowLeft`, `ArrowRight`, `ChevronLeft`, `ChevronRight`) with `rtl:rotate-180` where appropriate.
- Wrap inherently LTR strings (phone numbers, `₪149`, coupon codes like `MUCHIBUS10`, keyboard shortcuts `⌘K`, English passport names) in `dir="ltr"`.

---

## 5. Stage 3 Motion, Bidi & Layout Craft

- **Global Motion Wrapper (`src/components/motion/MotionPrimitives.tsx`):** Wrap the app root in `<MotionProvider>` (`<MotionConfig reducedMotion="user">`) so every transition automatically honors `prefers-reduced-motion`.
- **Shared Motion Constants:**
  - `SPRING_SNAPPY` (`{ type: "spring", stiffness: 420, damping: 32 }`) for shared `layoutId` tab indicators, filter transitions, and tactile confirmations.
  - `EASE_OUT` (`[0.22, 1, 0.36, 1]`) for subtle scroll reveals (`FadeInSection`), dropdown panels, and state swaps.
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

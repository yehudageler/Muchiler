---
trigger: glob
globs:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.astro"
  - "**/*.css"
---

# UI & Visual Design Rules (Muchiler)

> Follow `docs/DESIGN_SYSTEM.md` as the source of truth for Muchiler's brand colors, typography, and component patterns.

## 1. Semantic Tokens Only
- Use semantic design tokens defined in `src/app/globals.css` (`bg-background`, `bg-surface`, `bg-primary`, `bg-nature`, `bg-vip-surface`, `text-foreground`, `text-muted-foreground`, `border-border`).
- Never introduce hardcoded hex colors (`#...`) or raw Tailwind palette classes (`bg-indigo-500`, `text-gray-400`, `bg-blue-600`) inside component files.
- Respect `@theme { --color-*: initial; }` once enabled in `globals.css`.

## 2. Typography & Spacing Discipline
- Stick to 3-4 type roles max (Page Title, Section Heading, Body `16-18px`, Caption `13-14px`) and max 2 font weights (`400` and `600`/`700`).
- Body copy must use `leading-relaxed` (`1.5-1.75`) and limit reading width to `max-w-[60ch]` on desktop.
- Use 4px/8px spacing multiples only. Inner spacing within a group must be visibly smaller than outer spacing between groups (Law of Proximity).

## 3. Contrast & Accessibility (WCAG AA)
- Normal text (including muted labels, dates, and placeholders) must meet at least `4.5:1` contrast. Large text (`>= 24px` or `>= 19px` bold) and meaningful borders/icons must meet `3.0:1`.
- Never convey status or links by color alone; pair with underline, icon, or clear label.
- Keep control dimensions identical across rest, hover, and focus states (never add border/padding on hover that causes layout shift; use color, shadow, or `transform`).

## 4. Surface Mode & Visual Rhythm
- **Editorial / Persuade sections (homepage, country hubs, MuchiCard landing):** One clear focal point, single primary CTA per section (secondary actions use `outline` or `ghost`), and restrained CSS-first/`LazyMotion` motion.
- **Operate sections (filters, forms, admin, calculator):** Zero decorative animations; optimize for fast scanning, clarity, and predictable controls.
- Break monotony: never stack 3+ consecutive sections with identical white backgrounds and identical card grids. Alternate surface rhythm (`bg-background`, `bg-surface`, borderless lists with dividers, editorial/photo blocks).

## 5. Anti-AI-Slop Rules (Wave 1 & Wave 2)
- No purple/indigo default gradients, neon dark-mode glows (`box-shadow` chromatic halos), or pervasive glassmorphism.
- No nested cards inside cards (`card > card`). Flatten hierarchy with spacing, typography, and dividers.
- No "ghost cards" combining both a visible border AND a diffused drop shadow; pick one surface treatment consistently.
- No decorative 4px vertical accent stripes on card edges and no repetitive eyebrow pill badges above every section heading.
- Avoid generic filler icon sets (`Sparkles`, `Zap`, `Shield`, `Check`, `BarChart3` inside colored circles); use real partner logos, photography, or purposeful icons.

## 6. Mobile-First Verification
- Design and verify at `390px` (mobile) and `1440px` (desktop).
- Mobile navigation and footers must restructure cleanly (drawer/menu and vertical stack), never shrink horizontally or overflow.

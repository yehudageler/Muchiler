---
trigger: glob
globs:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.astro"
  - "**/*.css"
---

# Hebrew & RTL / BiDi Rules

## 1. Document & Provider Setup
- Keep `lang="he"` and `dir="rtl"` on `<html>`.
- If adding interactive `shadcn/ui` (Base UI / Radix) overlays, drawers, or dropdowns, wrap the app in `DirectionProvider` so keyboard navigation and positioning work natively in RTL.

## 2. Logical CSS Properties Only
- Always use logical Tailwind classes: `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`, `rounded-s-`, `rounded-e-`, `border-s-`, `border-e-`.
- Never use physical directional classes (`ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right`) for layout spacing or alignment.

## 3. Hebrew Typography
- Keep intentional Hebrew fonts (`Heebo` body, `Rubik` headings). Never let Hebrew fall back to system Arial.
- **Strictly forbidden on Hebrew text:** `uppercase`, `tracking-widest` / wide `letter-spacing` (triggers browser trailing-space alignment bug W3C `hebr-gap #19`), and `italic` (synthetically slants Hebrew glyphs).

## 4. BiDi Isolation (Mixed Hebrew / LTR Data)
- Isolate phone numbers (`type="tel"`, WhatsApp numbers), emails, URLs, promo codes, currency figures/codes, and credit card numbers inside `dir="ltr"` containers (with `inline-block` or `<bdi>` when inline) so digits, `+`, `-`, and `@` never jump out of order.
- Use `dir="auto"` on free-text inputs and user-generated mixed strings.

## 5. Icon & Component Mirroring (Hebrew Exceptions)
- **Mirror in RTL (`rtl:rotate-180`):** Directional arrows (next/previous), chevrons, send icons, and text-alignment/list icons.
- **Keep LTR (do NOT mirror):** Checkmarks, neutral objects, clocks and circular refresh arrows, geographic maps, photos, and brand logos.
- **Hebrew-specific LTR exceptions (Material 3):** Media player controls (play/pause/seek), timelines, linear progress bars, charts/graphs, and code blocks remain LTR in Hebrew.

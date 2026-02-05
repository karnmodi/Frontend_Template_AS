# Design System — Frontend Template

Single source of truth for UI: colors, typography, spacing, and patterns. Use this when building or generating UI so output stays consistent.

## Where tokens live

- **Design tokens:** `design-tokens/index.ts` — colors, fontFamily, fontSize, spacing, borderRadius, boxShadow, breakpoints.
- **Tailwind:** `tailwind.config.ts` extends the theme from those tokens. Use Tailwind utility classes; avoid arbitrary values.

## Colors

| Token group | When to use | Tailwind examples |
|-------------|--------------|-------------------|
| **primary** | Main brand, primary actions, links | `bg-primary-500`, `text-primary-600`, `border-primary-200` |
| **secondary** | Supporting UI, secondary actions | `bg-secondary-100`, `text-secondary-700` |
| **accent** | Highlights, CTAs, focus states | `bg-accent-500`, `ring-accent-400` |
| **neutral** | Text, borders, backgrounds | `text-neutral-900`, `bg-neutral-50`, `border-neutral-200` |
| **semantic** | Status and feedback | `text-semantic-error`, `bg-semantic-success` |
| **background** | Page/section background | `bg-background`, `bg-background-muted` |
| **surface** | Cards, panels, elevated areas | `bg-surface`, `bg-surface-elevated` |
| **border** | Dividers, outlines | `border-border`, `border-border-muted` |

**Contrast:** Use `primary-500`/`primary-600` for buttons; pair with white or `neutral-50` text. Body text: `neutral-700` or `neutral-900` on light; labels: `neutral-500` or `neutral-600`.

## Typography

- **Families:** `font-sans` (default), `font-mono` (code).
- **Sizes:** `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl` … `text-5xl`.
- **Weights:** `font-normal`, `font-medium`, `font-semibold`, `font-bold`.

**Usage:** Headings → `text-2xl`/`text-3xl` + `font-semibold` or `font-bold`. Body → `text-base`. Labels/captions → `text-sm` and optionally `text-neutral-500` or `text-neutral-600`.

## Spacing and layout

Use the spacing scale only (no arbitrary values): `1` (4px) through `24` (96px). Examples: `p-4`, `gap-6`, `space-y-4`, `mt-8`.

- **Inline / tight:** `gap-2`, `p-2`, `p-3`.
- **Components (e.g. buttons):** `px-4 py-2` or `p-4`.
- **Sections:** `py-8`, `py-12`, `gap-8`.

## Radii and shadows

- **Radii:** `rounded-sm`, `rounded` (md), `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full`.
- **Shadows:** `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`.

Use `rounded-md` (or `rounded-lg`) for cards and buttons; `shadow` or `shadow-md` for elevation.

## Component patterns

- **Buttons:** `rounded-md`, `px-4 py-2`, `font-medium`. Variants: primary (`bg-primary-500 text-white`), secondary (`bg-secondary-100 text-secondary-800`), ghost (`bg-transparent`), accent (`bg-accent-500 text-white`).
- **Cards:** `bg-surface` or `bg-surface-elevated`, `rounded-lg`, `shadow` or `shadow-md`, `p-6`.
- **Inputs:** `border border-border rounded-md px-3 py-2`; focus: `ring-2 ring-primary-500/20` (or `ring-primary-400`).

## Do / don’t

- **Do:** Use only token-based Tailwind classes from this system (e.g. `bg-primary-500`, `text-neutral-700`, `rounded-md`, `p-4`).
- **Do:** Prefer semantic names: `primary`, `surface`, `semantic-error` over raw hex or arbitrary values.
- **Don’t:** Use arbitrary values (e.g. `bg-[#3b82f6]`, `p-[13px]`) unless there is no token that fits.
- **Don’t:** Add new colors or scales in components; add them in `design-tokens/index.ts` and optionally in `globals.css` CSS variables, then use via Tailwind.

Reference this doc when implementing or generating UI so all screens stay on-brand and consistent.

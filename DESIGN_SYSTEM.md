# MV SECURITY Design System

The system records the visual rules used by the existing React + Tailwind CSS site. Keep current page markup and Header/Footer styling intact when introducing tokens; adopt shared components in new sections and future pages first.

## Brand palette

| Token | Value | Use |
| --- | --- | --- |
| `black` / `mv-black` | `#080808` | Page foundations, deep backgrounds |
| `graphite` / `mv-graphite` | `#171717` | Dark panels and text on cream |
| `card` / `mv-card` | `#151515` | Security cards |
| `white` / `mv-white` | `#FFFFFF` | Text and light surfaces |
| `cream` / `mv-cream` | `#F7F4ED` | Warm light sections |
| `cream-light` / `mv-cream-light` | `#FBF8F2` | Raised light surfaces |
| `gold` / `mv-gold` | `#D6AE55` | Primary accents and actions |
| `gold-light` / `mv-gold-light` | `#F2D58A` | Gold on dark surfaces |
| `gold-soft` / `mv-gold-soft` | `#E7D7B5` | Quiet highlights |
| `gold-dark` / `mv-gold-dark` | `#A98745` | Gold on light surfaces |

Legacy Tailwind names (`gold`, `gold-light`, `gold-dark`, `dark`, `card`) remain available to avoid changing current page rendering. CSS variables live in `src/design-system/tokens.css`.

## Type

- Sans: Avenir Next, Segoe UI, Helvetica Neue, Arial, sans-serif.
- Display accent: Georgia / Times New Roman, reserved for the established brand wordmark treatment.
- Body copy and controls: 16px minimum.
- Use `text-base` for body copy, `sm:text-lg` for lead text, and responsive `clamp()` sizing for major headings.
- Headings use clear weight and tight line height; use tracking sparingly for uppercase labels.

## Layout and spacing

- Mobile first. Tailwind breakpoints: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px.
- Shared content width: 1440px (`--mv-content-width`).
- Gutters: 20px base, 32px at `sm`, 48px at `lg`.
- Section vertical rhythm: 40px / 48px / 64px (`section-sm`, `section-md`, `section-lg`).
- Desktop grids collapse to one column below their layout breakpoint; avoid fixed widths that cause horizontal overflow.

## Corners and elevation

- Controls: 8px (`rounded-control`).
- Cards: 12px (`rounded-card`).
- Larger panels: 16px (`rounded-panel`).
- Gold shadows are subtle and reserved for primary controls or hover emphasis. Use `shadow-card`, `shadow-panel`, and `shadow-gold` rather than unrelated effects.

## Motion

- Fast feedback: 160ms. Standard hover/focus: 240ms. Entrance: up to 500ms.
- Use the `mv-motion-enter` and `mv-motion-hover` utilities for new UI where motion helps comprehension.
- Respect `prefers-reduced-motion`; both utilities turn off animation/transition under that preference.
- Avoid continuous motion and large positional movement.

## Shared components

- `Button`: `variant="primary|outline|outline-light|text|bare"`, `href` or `as="button"`, optional `loading` and `disabled`. Use `outline` on dark surfaces and `outline-light` on cream/white surfaces; the light variant uses dark text and a visible gold border for contrast.
- `Card`: `variant="dark|light|outline"`; accepts an `as` element and children.
- `SectionTitle`: `eyebrow`, `title`, optional `description`, `align="center|left"`, `tone="dark|light"`, and heading tag via `as`.
- `FormInput`: labeled `input`, `select`, or `textarea` via `as`; accepts `hint`, `error`, and native form props.
- `Accordion`: accessible native `<details>` disclosure with `title`, body children, optional `defaultOpen`, `name`, and `variant="dark|light"`.
- `PageBanner`: `image`, `alt`, `objectPosition`, optional `overlay`, `label`, and children. It follows the shared 500px internal-page banner and header offset.
- `Breadcrumbs`: `items` of `{ label, href? }`, `label`, and `tone="dark|light"`.

## Adoption

Use the tokens and components for new work. Existing pages may keep their current utility classes until an explicitly requested visual revision; do not bulk-migrate page markup because that can shift approved layouts. Keep Header and Footer unchanged unless the task specifically requests navigation or content changes.

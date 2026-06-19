# CLAUDE.md — Sâdhak.Holistic Landing Page

This file is persistent project context for Claude Code. Read it fully before writing any code, and keep referring back to it — the color values, copy, and structure here are the source of truth, not placeholders to improve on.

## 1. What this project is

Sâdhak.Holistic is the personal yoga, meditación and bienestar integral practice of **Stefi**, an Argentine teacher who teaches online (live, recorded, and 1-to-1) from wherever she's traveling. The brand voice is intimate, warm, spiritual, and unpretentious — first person, talking to one reader at a time, in rioplatense Spanish ("vos"). It is **not** a polished corporate wellness brand; it is "desde la vida real, no desde la perfección" (from real life, not from perfection).

This is a **single-page marketing site**: Hero → Welcome → About ("Sobre mí") → Services ("Clases") → Contact → Footer, plus a sticky nav.

Audience: Spanish-speaking adults, beginners welcome. Prices shown in AUD with USD equivalent. Class times run on Melbourne time.

## 2. Tech stack (required)

- **Next.js**, App Router, latest stable — follow the [official Next.js Project Structure guidelines](https://nextjs.org/docs/app/getting-started/project-structure) for folder layout. Don't invent a different structure.
- **Tailwind CSS** as the styling engine for all components. Every component should be styled with Tailwind utility classes, not inline styles and not ad-hoc CSS files per component.
- **`globals.css` is the base layer**: it defines the design tokens (as CSS custom properties) and a small number of semantic base classes (`.eyebrow`, `.lema`, etc. — see §4). Tailwind's theme should be configured to consume these tokens (via `@theme` if Tailwind v4, or `theme.extend` in `tailwind.config.ts` if v3) so utilities like `bg-terracota`, `text-heading`, `rounded-lg`, `shadow-md` map directly to the brand values below — never hardcode hex codes inside components.
- **GSAP** (+ `@gsap/react`'s `useGSAP` hook, and `ScrollTrigger`) for animation. See §7 for the animation brief.
- **Fonts via `next/font/google`** — do not link Google Fonts via `<link>` tags. Load Poppins and Lora through `next/font/google`, expose them as CSS variables, and wire those variables into the Tailwind font-family theme.
- Fully responsive / mobile-first. See §8.

## 3. Design tokens

### Color

Never pure white, never neutral gray — everything is warm.

| Token             | Hex       | Role                                    |
| ----------------- | --------- | --------------------------------------- |
| `--crudo`         | `#F5EFE0` | Page background (warm cream)            |
| `--arena`         | `#E8D5B0` | Secondary surfaces, cards, alt sections |
| `--arena-medio`   | `#D4B483` | Borders, dividers                       |
| `--highlight`     | `#C8845A` | Hover/focus accent, soft clay           |
| `--terracota`     | `#B5603A` | **Primary**: titles, brand name, icons  |
| `--naranja`       | `#D9622B` | Action / CTA buttons                    |
| `--naranja-hover` | `#B84A18` | CTA hover/pressed                       |
| `--tinta`         | `#3D2C1F` | Primary text (never black)              |
| `--tinta-suave`   | `#6B5644` | Secondary/muted text                    |
| `--tinta-tenue`   | `#9A8870` | Faint text, captions, placeholders      |
| `--blanco-calido` | `#FBF7EF` | Warmest near-white, raised cards        |
| `--terracota-08`  | `#F1E4DB` | Terracotta ~8% wash over crudo          |
| `--terracota-15`  | `#EAD4C6` | Terracotta ~15% wash over crudo         |

Semantic aliases (use these in components, not the raw names):

```
--surface-page: var(--crudo);
--surface-alt: var(--arena);
--surface-card: var(--blanco-calido);
--surface-sunken: var(--terracota-08);
--surface-inverse: var(--terracota);

--text-heading: var(--terracota);
--text-body: var(--tinta);
--text-muted: var(--tinta-suave);
--text-faint: var(--tinta-tenue);
--text-on-accent: var(--crudo);
--text-on-dark: var(--blanco-calido);

--border: var(--arena-medio);
--border-soft: #E0CFA8;
--border-strong: var(--highlight);

--accent: var(--naranja);
--accent-hover: var(--naranja-hover);
--accent-soft: var(--highlight);
--link: var(--terracota);
--link-hover: var(--naranja-hover);

--focus-ring: color-mix(in srgb, var(--naranja) 55%, transparent);
```

### Typography

- **Headings & UI**: Poppins — weights 400, 500 (default heading weight), 600 (emphasis/buttons).
- **Body**: Lora (serif) — weights 400, 500, 600, italic 400/500. Italic Lora is used specifically for "lemas" (mottos) and pull-quotes.
- Type scale (rem): `xs` 0.75 · `sm` 0.875 · `base` 1 · `md` 1.125 · `lg` 1.375 · `xl` 1.75 · `2xl` 2.25 · `3xl` 3 · `4xl` 4 (the last two are for hero/display sizes — in practice the hero headline uses `clamp(3rem, 9.5vw, 8.5rem)`, fluid).
- Line height: `tight` 1.15 (headings) · `snug` 1.3 · `normal` 1.6 (body default) · `relaxed` 1.8 (long-form prose, e.g. "Sobre mí").
- Letter spacing: `tight` -0.01em · `normal` 0 · `wide` 0.08em (nav/uppercase eyebrows) · `wider` 0.18em (small uppercase labels).
- **Eyebrows**: uppercase Poppins, 0.18em tracking, `--accent-soft` color.
- **Lemas**: italic Lora, `--terracota`, centered, framed by em dashes — e.g. _"— Al servicio del Bien Mayor —"_. Treat as a distinct, repeatable typographic moment, not a one-off.

### Spacing / layout

- 8px base scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.
- Radii: `sm` 6px · `md` 12px · `lg` 20px · `xl` 32px · `pill` 999px (all buttons/tags/chips) · `round` 50% (avatars/icon wells). Nothing sharp-cornered.
- Max content width 1120px; long-form prose narrows to 720px.
- Gutter: `clamp(1.25rem, 5vw, 4rem)`. Section vertical padding: `clamp(3.5rem, 8vw, 8rem)`. Generous, unhurried — breathing room is part of the brand.

### Shadows & motion

- Shadows are **warm-tinted brown**, never gray: `xs` `0 1px 2px rgba(61,44,31,.06)` · `sm` `0 2px 8px rgba(61,44,31,.07)` · `md` `0 8px 24px rgba(61,44,31,.09)` · `lg` `0 18px 48px rgba(61,44,31,.12)` · `accent` `0 10px 28px rgba(217,98,43,.28)` (used for lifted CTA buttons).
- Easing: `--ease-soft: cubic-bezier(.33,0,.2,1)` (default), `--ease-gentle: cubic-bezier(.4,0,.2,1)`.
- Durations: fast 140ms · base 240ms · slow 420ms.
- Hover: buttons deepen color; cards lift 4px + deepen shadow; nav links warm to terracota with a soft pill background.
- Press: buttons scale to ~0.97, icon buttons to ~0.92.
- Focus: 3px naranja focus ring + highlight border.

## 4. Base classes expected in `globals.css`

On top of the CSS variables above, keep these two semantic utility classes (they're used repeatedly and don't map cleanly to a single Tailwind utility):

```css
.eyebrow {
  font-family: var(--font-poppins);
  font-weight: 500;
  font-size: var(--text-sm);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent-soft);
}

.lema {
  font-family: var(--font-lora);
  font-style: italic;
  font-weight: 500;
  color: var(--text-heading);
  letter-spacing: -0.01em;
}
```

Everything else should be composed from Tailwind utilities driven by the theme tokens.

## 5. Components inventory

Build these as reusable components in `components/ui/` (see §9 for exact folder placement), styled with Tailwind:

- **Button** — variants: `primary` (naranja fill, crudo text, accent shadow), `secondary` (outline/terracota), `soft` / `ghost` (low-emphasis). Sizes sm/md/lg. Pill radius. Hover deepens color, press scales to 0.97.
- **IconButton** — circular, soft or solid variant, used for nav/social icons.
- **Badge** — variants: `neutral`, `live` (shows a dot, naranja), `terracota`, `accent`. Used on ClassCard.
- **Card** — base surface card (cream, soft arena border, `shadow-sm`), optional `hoverable` (lifts + `shadow-md` on hover).
- **SectionHeading** — eyebrow + title + intro paragraph, centered, used to open the Services section.
- **Input / Textarea** — label, placeholder, optional helper text, required state, warm focus ring matching `--focus-shadow`.
- **ClassCard** — composite: icon, title, badge, a 4-row label/value details list, price + secondary currency note, CTA button, optional `highlight` state (the 1-to-1 card is highlighted as the featured option).

## 6. Page content (use this copy verbatim — do not invent placeholder text)

**Nav links:** Inicio · Sobre mí · Clases · Contacto. Nav CTA button: "Escribime".

**Hero (`#inicio`)**

No eyebrow here — the headline is the first thing on the page. Layout is a full-bleed editorial moment, not the usual two-column `container-page` grid:

- Headline: "Sâdhak.Holistic" (the "." rendered in a contrasting accent color), forced to one line (`whitespace-nowrap`) and sized fluidly so it spans the **full width of the screen**, breaking out of the `container-page` max-width. It's centered, and pulled down with a negative bottom margin so it overlaps the image below it by roughly half the letterforms' height — half the line reads against the plain background, half against the image.
- Hero image: warm, sunlit yoga photography (placeholder Unsplash for now — see §10), bled from the **left edge of the screen** to past the horizontal middle (roughly 60% width on desktop), tucked up under the overlapping headline. On mobile it bleeds full-width edge to edge.
- Tagline + CTA sit to the right of the image, in the remaining column, with the normal page gutter on their right: Tagline: "Yoga real, para personas reales que buscan conocerse más y acercarse a Dios a través de esta práctica de autoconocimiento." CTA: "Ver clases". On mobile they drop below the image with the standard gutter on both sides.

**Welcome (`#hola`)**

- Kicker (italic): "¡Bienvenida, amiga!"
- Heading: "¡Hola! Soy Stephy"
- Body: "Hola, soy Stefi. Nací en un pequeño pueblo de Argentina donde viajar parecía imposible. El Yoga cambió eso — y cambió todo. Hoy comparto desde donde Dios quiera que esté, para que vos puedas practicar desde donde te encuentres."
- CTA: "Sobre mí"
- Two flanking portrait images (hidden on mobile in the original — see §8 for the improvement to make here).

**About (`#sobre`)** — background uses `--surface-sunken`

- Portrait image with a bottom gradient overlay and an italic caption over the image: "— desde la vida real, no desde la perfección —"
- A circular rotating "stamp" badge overlapping the image's top-right corner with circular text "SOBRE MÍ · AL SERVICIO DEL BIEN MAYOR ·" around the logo mark — this is a signature decorative detail, keep it.
- Heading: "Yoga es volver a casa — a tu cuerpo, a tu respiración, a Dios."
- Body 1: "Me perdí muchas veces y siempre me volví a encontrar. El Yoga me devolvió la calma que no sabía buscar, y con ella, una forma honesta de habitar mi propia vida. No enseño desde la perfección — enseño desde el camino."
- Body 2: "Hoy te acompaño en ese mismo proceso de autoconocimiento, con la práctica que reúne cuerpo, mente y espíritu. Si yo pude, vos también podés."
- CTA: "Ver clases"

**Services / Classes (`#clases`)**

- SectionHeading — eyebrow "Clases", title "Practicá conmigo, desde donde te encuentres", intro "En vivo, grabadas o de manera personalizada. Elegí la forma que mejor te acompañe en este momento."
- Three `ClassCard`s:
  1. "Clase en vivo" — badge "En vivo" (live variant) — details: Días: Martes y jueves · Horario: 8:00 (Melbourne) · Plataforma: Zoom en vivo · Duración: 60 min — price "$15 AUD" / "≈ $10 USD" — CTA "Quiero esta clase"
  2. "Clase grabada" — badge "Grabada" (terracota variant) — details: Acceso: Biblioteca online · Validez: 30 días · Nivel: Todos los niveles · Formato: Video + guía — price "$10 AUD" / "≈ $7 USD" — CTA "Quiero esta clase"
  3. "Clase 1 a 1" — badge "Personalizada" (accent variant) — details: Modalidad: 1 a 1, personalizada · Horario: A coordinar · Plataforma: Zoom privado · Enfoque: Tu intención — price "$40 AUD" / "≈ $26 USD" — CTA "Reservar mi espacio" — **this card is `highlight`ed** (it's the featured offering)
- Footnote (italic, faint): "Los horarios corren en hora de Melbourne. Si ninguno te queda cómodo, escribime y vemos juntas cómo acomodarlo. También hay lugares de solidaridad para quien lo necesite."

**Contact (`#contacto`)** — background uses `--surface-sunken`

- Heading: "¿Quieres practicar?"
- Body: "Escríbeme, con amor te acompaño. Contame qué buscás y armamos juntas el camino que mejor te haga sentir."
- Contact list (icon + label + value): Instagram → @sadhak.holistic · WhatsApp → "Mensaje directo" · Email → hola@sadhakholistic.com
- Form (right column, on a card surface): Input "Tu nombre" (placeholder "¿Cómo te llamás?", required) · Input "Email" (type email, placeholder "tu@email.com", helper "Te respondo con amor", required) · Textarea "Tu mensaje" (placeholder "Contame qué buscás...") · submit Button full-width "Enviar mensaje"
- Submitted state (replaces the form after submit): heading "Gracias, {nombre or 'amiga'}", body "Recibí tu mensaje con mucho cariño. Te respondo pronto, con amor te acompaño en este camino.", secondary button "Enviar otro mensaje" to reset.

**Footer**

- Logo mark (cream variant)
- Lema: "— Al servicio del Bien Mayor —"
- "Yoga · Meditación · Bienestar integral · Online, desde donde estés"
- Three circular icon links: Instagram, WhatsApp, Email
- "© 2026 Sâdhak.Holistic · Hecho con amor desde la vida real"

## 7. Voice & content rules (apply if any copy needs to be added or extended)

- First person, Stefi speaking directly to one reader. Address the reader as "vos"/"tú" in warm rioplatense Spanish.
- Sentence case in prose. UPPERCASE only for the small Poppins eyebrows.
- Em-dash asides are a signature rhythm: "...y cambió todo."
- Lemas are centered, italic, em-dash framed, and feel almost liturgical — don't reword them.
- Be concrete and honest about logistics (day, time, platform, price in two currencies) — no hype, no fake urgency/scarcity.

## 8. Animation brief (GSAP)

The brand is "gentle and slow," never flashy. The goal is animation that feels like warm light moving across the page — noticeable, a little delightful, never showy. Concretely:

- Use GSAP's `ScrollTrigger` for scroll-based reveals, and the `useGSAP` hook (from `@gsap/react`) inside components for setup/cleanup so animations don't leak across route changes.
- **Hero load-in**: a single orchestrated sequence on page load — the headline goes first (a soft per-character stagger, used once, here, not repeated elsewhere), then the image and tagline/CTA settle in together with a slight translateY + fade. This is the one place to spend a bit more animation budget, since it's the thesis moment of the page.
- **Scroll reveals**: as each section enters the viewport, fade + small translateY (12–24px) on its main content blocks, staggered slightly between elements in the same section (e.g. the two welcome images and the center text block). Use `--ease-soft` and durations in the 400–600ms range for these (slightly slower than the micro-interaction durations in the token list, since these are bigger, scroll-triggered moments).
- **About "stamp" badge**: keep the circular text rotating slowly and continuously (this is the one acceptable "ambient/infinite" animation — it's a signature detail, not noise) — very slow, e.g. 40–60s per rotation, easeNone/linear.
- **ClassCards**: stagger their entrance left-to-right/top-to-bottom on scroll; on hover, lift 4px and deepen shadow (this can be plain CSS/Tailwind transition rather than GSAP, since it's a simple two-state hover).
- **Buttons**: press-scale to ~0.97 — fine as a CSS active-state transition, doesn't need GSAP.
- **Contact form → submitted state**: animate the cross-fade between the form and the "Gracias" confirmation (fade out/up, fade in/up) rather than an abrupt swap.
- **Restraint rule**: pick 4–6 real "moments" (hero load, section reveals, the stamp rotation, card stagger, form transition, maybe a subtle parallax on the hero image) and execute those well, rather than wiring every single element with its own animation. Respect `prefers-reduced-motion` — wrap GSAP timelines so they reduce to instant/opacity-only transitions for users who request reduced motion.

## 9. Project structure

Follow the [official Next.js App Router project structure guidelines](https://nextjs.org/docs/app/getting-started/project-structure). Concretely for this project:

```
app/
  layout.tsx          → root layout, loads fonts via next/font/google, sets <html> lang="es"
  page.tsx             → composes the section components in order
  globals.css           → design tokens (§3) + Tailwind layers + base classes (§4)
components/
  ui/                   → Button, IconButton, Badge, Card, Input, Textarea, SectionHeading
  sections/              → Nav, Hero, Welcome, About, Services, Contact, Footer
  animations/             → small wrapper components/hooks for GSAP reveals (e.g. a <Reveal> wrapper, a useScrollReveal hook)
lib/
  gsap.ts                → GSAP registration (gsap.registerPlugin(ScrollTrigger)) and shared animation config (easing/duration constants pulled from the design tokens)
public/
  images/                 → logo-terracota.png, logo-crudo.png, logo-naranja.png (copy these in from the supplied brand assets), plus any local photography once Stefi's real photos are available
```

Use TypeScript. Keep section components self-contained (each owns its own GSAP triggers via `useGSAP`, scoped to its own ref) so the page composes cleanly in `app/page.tsx`.

## 10. Images

The original design uses Unsplash placeholders (warm/golden tones, yoga/meditation/nature) because Stefi's own photography isn't ready yet:

- Hero: `photo-1545205597-3d9d02c29597`
- Welcome left: `photo-1506126613408-eca07ce68773`
- Welcome right: `photo-1544367567-0f2fcb009e0b`
- About: `photo-1554244933-d876deb6b2ff`

Keep using `next/image` with these as remote images (configure `next.config` `images.remotePatterns` for `images.unsplash.com`) for now, but mark each with a short `{/* TODO: swap for Stefi's real photo */}` comment — these are explicitly placeholders, not final assets.

## 11. Mobile responsiveness

The original collapsed at an 860px breakpoint by simply hiding things (nav links, welcome side images) — that's a gap, not a pattern to repeat as-is:

- Implement a real **mobile nav** (hamburger → slide-in or dropdown menu with the same four links + the "Escribime" CTA) instead of just hiding the links with no replacement.
- On mobile, the welcome section's two side portrait images shouldn't simply disappear — consider stacking one above/below the text, or showing a single image, rather than losing them entirely.
- All grids (`welcome`, `about`, `contact`) collapse to a single column on small screens; the hero (already full-bleed, not a `container-page` grid — see §6) stacks to headline → full-width image → tagline/CTA.
- Hero headline scales fluidly via `clamp()` (~2.25rem–11rem) so it stays single-line and full-width at any viewport size.
- Touch targets (buttons, icon links) stay at least 44px.
- Test at common breakpoints: 375px, 768px, 1024px, 1440px.

## 12. Accessibility

- Semantic HTML (`<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`), one `<h1>` (hero), proper heading hierarchy after that.
- All images have descriptive `alt` text (already drafted in §10/§6 sources — reuse those, e.g. "Práctica de yoga a la luz de la tarde").
- Icon-only links/buttons get `aria-label`.
- Visible focus states using the `--focus-shadow` token — don't remove the browser focus outline without replacing it.
- Respect `prefers-reduced-motion` for all GSAP animations (see §8).

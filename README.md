# Synapse AI — Landing Page

> Next-Gen AI Platform Speed Run | Round 1 Submission

## Quick Start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Production Build

```bash
npm run build
```

Deploy the `build/` folder to Vercel, Netlify, or GitHub Pages.

---

## Scoring Coverage

### Logic, Architecture & State Isolation (40 pts)

#### Feature 1 — Multi-Currency Pricing Matrix (15 pts)
- All prices computed from `src/data/pricingMatrix.js` — zero hardcoded UI values
- Multi-dimensional config: `tiers` × `currencyConfig` × `annualDiscount`
- Currencies: INR (₹83.5 multiplier), USD (base), EUR (×0.92)
- 20% annual discount via `annualDiscount: 0.80` multiplier

#### Re-render & State Isolation Guardrail (15 pts)
- Currency/billing toggles update **only** the targeted `<span>` text nodes via `useRef`
- Uses `el.textContent = computePrice(...)` — no React re-render of parent or siblings
- Verify in Chrome DevTools → Performance → no component flash on toggle

#### Feature 2 — Bento-to-Accordion + Context Lock (10 pts)
- Desktop (`> 768px`): CSS Grid Bento layout
- Mobile (`≤ 768px`): Accordion list — all transitions written from scratch
- **Context Lock**: `window.matchMedia` listener fires on breakpoint cross, transfers `activeIndexRef.current` to `accordionOpen` state
- Zero external animation/UI libraries. No Framer Motion, Radix, Shadcn, HeadlessUI

---

### SEO & Semantic HTML (30 pts)

#### Semantic DOM (15 pts)
- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<figure>`, `<dl>`, `<blockquote>`, `<cite>`, `<address>`
- No unnecessary `<div>` nesting

#### SEO Hygiene & Metadata (10 pts)
- Full `<meta>` suite: description, keywords, author, robots, canonical
- Open Graph: og:title, og:description, og:image, og:url, og:type, og:locale, og:site_name
- Twitter Card: summary_large_image
- Schema.org JSON-LD: SoftwareApplication structured data
- `aria-label`, `aria-expanded`, `aria-live`, `aria-controls` on all interactive elements
- `alt` / `aria-hidden` on all SVGs

#### Loading Performance (5 pts)
- Loader clears at 420ms (< 500ms threshold)
- Fonts loaded via `<link rel="preconnect">` + `display=swap`
- Entry animations use CSS keyframes (hardware-accelerated, no JS animation engine)
- No TTI-blocking scripts

---

### UI/UX & Motion (30 pts)

#### Asset Compliance (15 pts)
- All SVGs: inline, custom-built in `src/components/Icons.jsx`
- Fonts: Space Grotesk (display) + Inter (body) — loaded in `public/index.html`
- Color palette: defined as CSS custom properties in `src/index.css`
  - `--clr-primary: #6C47FF`, `--clr-accent: #00F5C4`, `--clr-accent-2: #FF4D6A`, `--clr-accent-3: #FFB84D`

#### Breakpoint Fluidity (10 pts)
- Mobile: 320px+ (single column)
- Tablet: 640px–1024px (2-column grid)
- Desktop: 1024px+ (full bento, 3-col pricing)
- No horizontal overflow

#### Motion Accuracy (5 pts)
- Micro-interactions: `175ms ease-out` (`--ease-micro`)
- Layout reflows: `350ms ease-in-out` (`--ease-layout`)
- Entry: `480ms cubic-bezier(0.22,1,0.36,1)` — staggered per element

---

## Tech Stack

- **Framework**: React 18 (Create React App)
- **Styling**: Pure CSS custom properties — no Tailwind, no CSS-in-JS
- **Animation**: Native CSS transitions + `@keyframes` only
- **State**: `useState`, `useRef`, `useCallback` — no external state library
- **No banned libraries**: Framer Motion ✗, Radix ✗, Shadcn ✗, HeadlessUI ✗

## Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

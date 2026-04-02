# Research: Homepage Foundation

**Feature**: `001-homepage-foundation`
**Date**: 2026-04-01

## R1: Web Framework Selection

**Decision**: Next.js 15 with App Router and static export

**Rationale**:
- App Router is the current-generation architecture for Next.js, built
  on React Server Components and React 19.
- Static export (`output: 'export'`) generates pure HTML/CSS/JS with
  zero server infrastructure — ideal for a frontend-first portfolio
  with no backend yet.
- Built-in `next/font` eliminates CLS from font loading. Built-in
  `next/image` handles responsive images and modern formats.
- Metadata API provides type-safe SEO/OG tag management.
- File-based routing means adding future pages (project details, blog)
  requires only adding files — no router configuration.
- Massive ecosystem, excellent TypeScript support, strong AI/LLM
  familiarity.

**Alternatives considered**:
- **Astro**: Excellent for content-heavy static sites. Weaker choice
  here because the portfolio will evolve toward interactive features
  (dashboards, dynamic content) where React's component model is
  stronger. Astro's island architecture adds complexity for a
  React-heavy interactive site.
- **Vite + React Router**: No built-in SSG, no metadata API, no image
  optimization. More assembly required for equivalent features.
- **Remix**: Server-first architecture. Requires a runtime server, which
  is unnecessary overhead for a static portfolio.

## R2: Styling Approach

**Decision**: Tailwind CSS 4

**Rationale**:
- Zero runtime CSS — all styles resolved at build time via PostCSS.
- Utility-first approach accelerates responsive design iteration.
- Tailwind v4 uses CSS-native configuration (`@theme` directive in CSS)
  instead of `tailwind.config.js`, reducing config file overhead.
- Design tokens map naturally to Tailwind's theme system (colors,
  spacing, font sizes, breakpoints).
- Automatic purging ensures only used utilities ship to production.
- AI-assisted development works well with Tailwind — utilities are
  self-documenting and LLMs produce accurate Tailwind code.

**Alternatives considered**:
- **CSS Modules**: Good encapsulation but verbose for responsive patterns.
  No built-in design token system.
- **styled-components / Emotion**: Runtime CSS-in-JS adds ~10–15KB to
  bundle and incurs runtime style computation. Violates Performance-First
  principle.
- **Vanilla Extract**: Zero-runtime like Tailwind but higher learning
  curve, smaller ecosystem, and less AI familiarity.
- **UnoCSS**: Similar philosophy to Tailwind but smaller ecosystem and
  less community support.

## R3: Animation Library

**Decision**: Framer Motion 11

**Rationale**:
- Declarative React API — animations defined as props, not imperative
  sequences. Highly readable and maintainable.
- Built-in `useReducedMotion` hook for accessibility compliance.
- `whileInView` prop handles scroll-triggered animations without manual
  Intersection Observer setup.
- `AnimatePresence` for mount/unmount animations (mobile menu, modals).
- Stagger orchestration via `staggerChildren` in parent variants.
- GPU-accelerated by default (transforms + opacity).
- Tree-shakeable — only imported features are bundled (~15KB gz for
  typical usage).

**Alternatives considered**:
- **CSS-only animations**: Sufficient for hover effects and simple
  transitions. Insufficient for scroll-triggered entrances, stagger
  orchestration, and mount/unmount animations.
- **GSAP**: Industry-standard animation engine. More powerful timeline
  API but imperative, heavier (~25KB gz), and requires manual React
  integration. Overkill for this scope.
- **Motion One**: Lightweight alternative (~3KB) but lacks React-specific
  features (AnimatePresence, layout animations) and has a smaller
  ecosystem.
- **CSS `@starting-style` + `transition-behavior`**: Emerging CSS
  standard for entry animations. Not yet widely supported (Safari
  partial). Insufficient for stagger and orchestration.

## R4: Content Data Architecture

**Decision**: Typed TypeScript data files in `src/data/`

**Rationale**:
- Full compile-time type checking on all content. Typos and schema
  violations caught before build.
- No data fetching layer, no async patterns, no loading states — content
  is imported like any other module.
- Clear migration path: replace static imports with `async` functions
  that fetch from an API/CMS and return the same TypeScript types.
  Components never change.
- Single source of truth per content domain (profile, projects, etc.).
- AI-friendly: content is plain TypeScript, easy to read and modify.

**Alternatives considered**:
- **MDX files**: Good for long-form content (blog posts) but adds
  build complexity and is overkill for structured data like metrics and
  project cards. No type safety without additional tooling.
- **JSON files**: Lacks type safety at the source. Requires separate
  schema validation. Less ergonomic than TypeScript for complex objects.
- **YAML files**: Similar to JSON but with added parsing dependency.
  No type safety.
- **Contentlayer / Velite**: Content SDK with type safety, but adds a
  build-time dependency and is unnecessary for <10 content files.
  Violates Simplicity/YAGNI.

## R5: Testing Approach

**Decision**: Vitest + Playwright + axe-core

**Rationale**:
- **Vitest**: Drop-in replacement for Jest with native TypeScript and
  ESM support. Fast watch mode. Compatible with React Testing Library
  for component unit tests.
- **Playwright**: Cross-browser integration testing. Can test at
  specific viewport sizes (320px, 768px, 1440px). Built-in screenshot
  capabilities for future visual regression.
- **axe-core** (via `@axe-core/playwright`): Automated accessibility
  scanning integrated into Playwright test runs. Catches WCAG
  violations programmatically.

**Scope decision**: For this first increment, testing focuses on:
1. Content data validation (unit) — ensures data files conform to types
2. Homepage rendering and interaction (integration) — all sections
   render, nav works, mobile menu opens
3. Accessibility scanning (automated) — zero critical/serious violations

Visual regression testing deferred per Principle XI (YAGNI).

## R6: Font Selection

**Decision**: Geist (sans-serif, variable weight) via `next/font`

**Rationale**:
- Designed by Vercel specifically for developer/technical interfaces.
  Modern, clean, excellent legibility at all sizes.
- Variable font — single file serves all weights, reducing HTTP
  requests.
- Loaded via `next/font/local` with `display: swap` for zero CLS.
  Automatically self-hosted (no external font service requests).
- Pairs well with monospace variant (Geist Mono) for future code
  snippets or technical content.

**Alternatives considered**:
- **Inter**: Excellent general-purpose sans-serif. Slightly less
  distinctive personality than Geist for a technical portfolio.
- **Plus Jakarta Sans**: Beautiful geometric sans-serif. Strong
  personality but may feel too playful for a data/engineering portfolio.
- **System fonts**: Zero loading cost but inconsistent across platforms
  and lacks the premium feel required by the constitution.

## R7: Deployment Target

**Decision**: Static hosting (Vercel, Netlify, or equivalent)

**Rationale**:
- Static export produces plain HTML/CSS/JS files deployable anywhere.
- Vercel is the natural choice for Next.js (zero-config deployment,
  CDN, preview deployments) but the static output is portable.
- No server-side infrastructure to manage or pay for.
- CDN distribution ensures fast global load times.
- When backend is added later, switch from static export to Vercel
  serverless — same hosting platform, incremental migration.

**Alternatives considered**:
- **GitHub Pages**: Free but limited (no custom headers, no redirects,
  no preview deployments). Acceptable fallback.
- **Cloudflare Pages**: Strong CDN, free tier. Good alternative to
  Vercel.
- **Self-hosted**: Unnecessary operational overhead for a static site.

# Implementation Plan: Homepage Foundation

**Branch**: `001-homepage-foundation` | **Date**: 2026-04-01 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-homepage-foundation/spec.md`

## Summary

Deliver a foundational single-page homepage for a personal portfolio
website. The homepage introduces the professional's identity and value
proposition across data, development, and analytics — with a polished,
minimal, and responsive design. Built with Next.js (App Router) and
Tailwind CSS, statically generated, with content decoupled into typed
data files for future backend/CMS migration. Motion handled via
Framer Motion with reduced-motion awareness.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)
**Framework**: Next.js 15 (App Router, React 19)
**Rendering Strategy**: Static Site Generation (SSG) via `output: 'export'`
**Primary Dependencies**: Next.js, React, Tailwind CSS 4, Framer Motion
**Storage**: N/A — static content in TypeScript data files
**Testing**: Vitest (unit), Playwright (integration/a11y), axe-core
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge — last 2 versions)
**Project Type**: Static web application (frontend-only)
**Performance Goals**: Lighthouse 90+, LCP <2s on 4G, CLS <0.1, 60fps animations
**Constraints**: No backend, no database, no server-side processing. JavaScript bundle <100KB gzipped (first load).
**Scale/Scope**: Single page, ~8 sections, ~15 components

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Performance-First | ✅ PASS | SSG eliminates server cost; Tailwind purges unused CSS; Framer Motion is the only runtime dependency beyond React. Bundle budget defined (<100KB gz). |
| II. Accessibility | ✅ PASS | Semantic HTML required in all components. axe-core in CI. Keyboard navigation and screen reader testing in acceptance criteria. |
| III. Minimalism with High Visual Impact | ✅ PASS | Design system enforces constrained palette, type scale, spacing scale. No decorative-only elements. |
| IV. Meaningful Motion | ✅ PASS | Framer Motion chosen for declarative, performant animation. `prefers-reduced-motion` respected globally. No motion without purpose. |
| V. Component-Driven Architecture | ✅ PASS | All UI built as typed React components. Design tokens centralized. Shared components extracted only at 3+ usage threshold. |
| VI. Mobile-First & Responsive | ✅ PASS | Tailwind's mobile-first breakpoints. Responsive layout validated at 320px–2560px. |
| VII. Code Clarity & AI-Collaboration | ✅ PASS | TypeScript strict mode. Small, focused files. Descriptive naming. Co-located tests. |
| VIII. Modularity & Separation of Concerns | ✅ PASS | Content in `/src/data/`, components in `/src/components/`, styles via Tailwind tokens. Content swappable without touching components. |
| IX. Type Safety | ✅ PASS | TypeScript strict across entire codebase. All content, props, and config typed. No `any`. |
| X. Content as First-Class Concern | ✅ PASS | Typed data files with structured content for each section. Content types enforce schema. |
| XI. Simplicity & YAGNI | ✅ PASS | No state management library, no CMS, no API routes, no auth, no i18n. Only what the homepage needs. |

**Gate result: ALL PASS — no violations. Proceeding to Phase 0.**

## Technology Decisions

### Framework: Next.js 15 (App Router)

**Decision**: Use Next.js with App Router and static export.

**Rationale**:
- App Router is the current standard for Next.js projects (React Server Components, layouts, metadata API)
- Static export (`output: 'export'`) produces a zero-server deployment — just HTML, CSS, JS
- Built-in image optimization, font optimization, and metadata API reduce boilerplate
- File-based routing scales naturally when future pages are added
- React 19 compatibility out of the box

**Alternatives considered**:
- Astro: Strong for content sites, but weaker React ecosystem integration for interactive components and future dynamic features
- Vite + React: No built-in SSG, routing, or metadata API — more assembly required
- Remix: Server-oriented by design; poor fit for static-first portfolio

### Styling: Tailwind CSS 4

**Decision**: Tailwind CSS with a custom design token layer via CSS custom properties.

**Rationale**:
- Zero runtime cost — all styles compiled at build time
- Utility-first approach aligns with component-driven architecture
- Custom theme configuration maps directly to design tokens (colors, spacing, typography)
- Excellent responsive design utilities (mobile-first breakpoints)
- Large ecosystem and AI-friendly (LLMs understand Tailwind well)
- Tailwind v4 uses CSS-native configuration, reducing config overhead

**Alternatives considered**:
- CSS Modules: Good isolation but verbose for utility patterns; slower iteration on responsive layouts
- styled-components / Emotion: Runtime CSS-in-JS — violates Performance-First principle
- Vanilla Extract: Zero-runtime but higher learning curve and less ecosystem support

### Animation: Framer Motion

**Decision**: Framer Motion for all entrance, scroll-triggered, and interaction animations.

**Rationale**:
- Declarative API keeps animation logic readable and maintainable
- Built-in `useReducedMotion` hook for accessibility
- GPU-accelerated transforms by default (no layout thrashing)
- `whileInView` for scroll-triggered animations without Intersection Observer boilerplate
- Small incremental bundle impact when tree-shaken (~15KB gz for used features)

**Alternatives considered**:
- CSS-only animations: Sufficient for simple transitions but lacks scroll-trigger orchestration and stagger control
- GSAP: More powerful but heavier (~25KB gz), imperative API less AI-friendly
- Motion One: Lighter but less mature ecosystem and fewer React integrations

### Content Strategy: Typed Data Files

**Decision**: Homepage content lives in TypeScript files under `src/data/` with exported typed objects/arrays.

**Rationale**:
- Full type safety — content changes caught at compile time
- No build-time data fetching complexity
- Easy to find, read, and modify (single source of truth per section)
- Migration path: replace imports with API calls or CMS fetches later — component interfaces remain unchanged
- Co-locatable with types in `src/types/`

**Structure**:
```
src/data/
├── profile.ts        # name, role, value proposition, summary, social links
├── expertise.ts      # areas of expertise with descriptions
├── projects.ts       # selected project entries
├── journey.ts        # study milestones and learning highlights
├── metrics.ts        # professional indicators
└── navigation.ts     # nav items and section anchors
```

### Testing Strategy

**Decision**: Vitest for unit tests, Playwright for integration/accessibility, axe-core for automated a11y.

**Rationale**:
- Vitest: Fast, TypeScript-native, compatible with React Testing Library
- Playwright: Cross-browser integration tests, visual viewport testing
- axe-core (via @axe-core/playwright): Automated accessibility scanning integrated into Playwright runs
- No visual regression testing in this increment (deferred — Principle XI)

**Scope for this increment**:
- Unit tests: Design token utilities, content data validation, utility functions
- Integration tests: Homepage renders all sections, navigation smooth-scroll works, mobile menu opens/closes
- Accessibility tests: axe-core scan of full page, keyboard navigation flow

## Project Structure

### Documentation (this feature)

```text
specs/001-homepage-foundation/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx           # Root layout (fonts, metadata, global providers)
│   ├── page.tsx             # Homepage — composes section components
│   └── globals.css          # Tailwind directives + CSS custom properties
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Sticky header with nav (desktop + mobile)
│   │   ├── Footer.tsx       # Footer with copyright + social links
│   │   ├── MobileMenu.tsx   # Mobile navigation drawer/overlay
│   │   └── Section.tsx      # Reusable section wrapper (id, spacing, semantics)
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx        # Landing / above-the-fold identity
│   │   ├── AboutSection.tsx       # Professional summary
│   │   ├── ExpertiseSection.tsx   # Areas of expertise cards
│   │   ├── ProjectsSection.tsx    # Selected project cards
│   │   ├── JourneySection.tsx     # Study journey / milestones
│   │   ├── MetricsSection.tsx     # Professional indicators
│   │   └── ContactSection.tsx     # CTA / contact area
│   │
│   └── ui/
│       ├── AnimatedSection.tsx    # Scroll-triggered entrance wrapper
│       ├── ProjectCard.tsx        # Individual project card
│       ├── MetricCard.tsx         # Individual metric display
│       ├── ExpertiseCard.tsx      # Individual expertise area
│       ├── JourneyItem.tsx        # Individual milestone entry
│       └── SocialLink.tsx         # Social profile link with icon
│
├── data/
│   ├── profile.ts           # Professional identity content
│   ├── expertise.ts         # Expertise areas content
│   ├── projects.ts          # Project entries content
│   ├── journey.ts           # Study milestones content
│   ├── metrics.ts           # Professional metrics content
│   └── navigation.ts        # Navigation items + section IDs
│
├── lib/
│   └── utils.ts             # Shared utilities (cn helper, etc.)
│
└── types/
    └── content.ts           # TypeScript interfaces for all content entities

tests/
├── unit/
│   └── content.test.ts      # Content data validation tests
├── integration/
│   └── homepage.spec.ts     # Playwright: full homepage rendering + interaction
└── accessibility/
    └── a11y.spec.ts         # Playwright + axe-core: accessibility scan

public/
├── fonts/                   # Self-hosted font files (subset, woff2)
├── images/                  # Optimized static images
└── og-image.png             # Open Graph social sharing image
```

**Structure Decision**: Next.js App Router single-project structure. All
source code under `src/` following Next.js conventions. Components split
into `layout/` (structural), `sections/` (page-level compositions), and
`ui/` (reusable presentational primitives). Content decoupled into
`data/` with types in `types/`. Tests at project root under `tests/`.

## Design System Foundation

### Typography

- **Font**: One primary font family (sans-serif, variable weight).
  Inter or Geist as candidates — both have excellent legibility and
  modern feel. Loaded via `next/font` for zero-CLS font loading.
- **Scale**: 5 sizes — `xs` (12px), `sm` (14px), `base` (16px),
  `lg` (20px), `xl` (24px), `2xl` (32px), `3xl` (48px), `4xl` (64px).
  Responsive scaling via Tailwind's responsive prefixes.

### Spacing

- **Base unit**: 4px (Tailwind default). All spacing uses multiples of 4.
- **Section spacing**: Generous vertical padding (80–120px desktop,
  48–64px mobile) to create breathing room between sections.

### Color

- **Palette**: Neutral-dominant (grays/slate) with one accent color.
  High contrast for text. Subtle tints for backgrounds and cards.
- **Defined as CSS custom properties** in `globals.css` for easy theming
  and future dark mode support.
- **Contrast**: All text/background combinations MUST meet WCAG AA (4.5:1
  for body text, 3:1 for large text).

### Breakpoints

- `sm`: 640px (large phones)
- `md`: 768px (tablets — mobile nav breakpoint)
- `lg`: 1024px (small desktops)
- `xl`: 1280px (desktops)
- `2xl`: 1536px (large screens)

### Layout

- **Max content width**: 1280px, centered with auto margins.
- **Grid**: CSS Grid for section layouts. Flexbox for inline arrangements.
- **Container**: Consistent horizontal padding (16px mobile, 24px tablet,
  32px desktop).

## Animation Strategy

### Approach

All animations use Framer Motion with a global motion configuration:

1. **Entrance animations**: Sections fade-in and translate-up on scroll
   via `whileInView`. Staggered children for lists (expertise cards,
   project cards, metrics).
2. **Navigation transitions**: Smooth scroll via native CSS
   `scroll-behavior: smooth` (no JS overhead). Mobile menu
   open/close via Framer Motion `AnimatePresence`.
3. **Hover interactions**: Scale/opacity microinteractions on cards and
   links via Tailwind `hover:` utilities + CSS transitions (no Framer
   Motion needed for simple hovers).
4. **Reduced motion**: A global `useReducedMotion` check wraps all
   Framer Motion animations. When active, all entrance animations
   render immediately (no opacity/translate), and transitions use
   `duration: 0`.

### Performance Guards

- All transforms use GPU-composited properties only (`transform`,
  `opacity`). No animating `width`, `height`, `top`, `left`.
- `will-change` applied sparingly and only during active animation.
- No animation on initial server render — all motion triggers
  client-side after hydration.

## Content Organization

Content is organized as typed TypeScript exports. Each file exports a
single constant (or array) that components import directly.

**Migration path**: When backend/CMS is added later, replace static
imports with async data fetching functions that return the same types.
Component interfaces remain unchanged.

Example pattern:
```typescript
// src/data/projects.ts
import type { ProjectEntry } from '@/types/content';

export const projects: ProjectEntry[] = [
  {
    title: 'Project Name',
    description: 'Brief description of the project.',
    tags: ['Data Engineering', 'Python'],
  },
  // ...
];
```

## SEO & Metadata

- Use Next.js `metadata` export in `layout.tsx` for global metadata
  and `page.tsx` for page-specific overrides.
- Open Graph image served from `/public/og-image.png`.
- JSON-LD structured data for `Person` schema embedded in the homepage.
- Canonical URL set in metadata.

## Quality Gates

| Gate | Tool | Threshold |
|------|------|-----------|
| Performance | Lighthouse CI | Score ≥ 90 |
| Accessibility | axe-core via Playwright | 0 critical/serious violations |
| Accessibility | Manual keyboard test | All interactive elements reachable |
| CLS | Lighthouse | < 0.1 |
| LCP | Lighthouse | < 2s on simulated 4G |
| Bundle size | Next.js build output | First-load JS < 100KB gz |
| Type safety | `tsc --noEmit` | 0 errors |
| Linting | ESLint | 0 errors |
| Formatting | Prettier | All files formatted |
| Responsiveness | Playwright viewports | 320px, 768px, 1024px, 1440px, 2560px |

## Complexity Tracking

> No Constitution Check violations detected. No complexity justifications required.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| *(none)* | — | — |

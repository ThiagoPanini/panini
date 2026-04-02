<!--
Sync Impact Report
===================
- Version change: 0.0.0 → 1.0.0
- Bump rationale: MAJOR — initial constitution ratification; defines all
  foundational principles from scratch.
- Modified principles: N/A (first version)
- Added sections: Core Principles (11 principles), Content & Product
  Standards, Design Standards, Technology Guidelines, Performance Standards,
  Accessibility Standards, SEO & Web Best Practices, Future-Readiness,
  Code & Project Organization, Testing & Quality, Non-Goals, Governance
- Removed sections: N/A
- Templates requiring updates:
  - .specify/templates/plan-template.md — ✅ no changes needed (Constitution
    Check section already references constitution generically)
  - .specify/templates/spec-template.md — ✅ no changes needed (template is
    principle-agnostic)
  - .specify/templates/tasks-template.md — ✅ no changes needed (phase
    structure accommodates any principle set)
- Follow-up TODOs: none
-->

# Panini Constitution

## Core Principles

### I. Performance-First

Every feature, animation, and visual element MUST justify its runtime
cost. Core Web Vitals (LCP, CLS, INP) MUST be monitored and defended.
JavaScript payload MUST be minimized — no heavy runtime libraries without
measurable benefit. Visual richness MUST NOT degrade load time or
interaction responsiveness.

### II. Accessibility as a Core Quality Attribute

Accessibility is NOT optional. All content MUST use semantic HTML. All
interactive elements MUST be keyboard-navigable. Color contrast MUST meet
WCAG 2.1 AA minimums. Motion and animation MUST respect
`prefers-reduced-motion`. Screen reader compatibility MUST be verified for
all navigation flows and dynamic content.

### III. Minimalism with High Visual Impact

The design language MUST favor restraint: strong typography, generous
whitespace, deliberate hierarchy, and refined composition. Every visual
element MUST earn its place. Decoration without function MUST be removed.
The result MUST feel sophisticated, technically mature, and memorable.

### IV. Meaningful Motion

Animation and transitions MUST serve a purpose: guiding attention,
communicating state, or creating spatial understanding. Motion MUST be
smooth (60fps target), subtle, and never block interaction. Excessive or
gratuitous animation MUST be avoided. Motion MUST degrade gracefully on
low-powered devices and when reduced-motion is preferred.

### V. Component-Driven Architecture

UI MUST be built from composable, reusable components with clear
boundaries. Each component MUST have a single responsibility. Design
primitives (spacing, color, typography, layout) MUST be standardized as
tokens or constants. Shared patterns MUST be extracted only when used in
three or more places — not before.

### VI. Mobile-First & Responsive

All layouts MUST be designed mobile-first and scale gracefully to larger
viewports. Breakpoints MUST be defined consistently. Touch targets MUST
meet minimum size guidelines. No content or functionality MUST be
exclusive to desktop unless explicitly justified.

### VII. Code Clarity & AI-Collaboration Friendliness

Code MUST be readable, self-documenting, and structured for easy
comprehension by both humans and LLMs. Files MUST be focused and
reasonably sized. Naming MUST be descriptive and consistent. Complex logic
MUST be broken into well-named functions. The codebase MUST be easy to
navigate, extend, and refactor with AI-assisted tooling.

### VIII. Modularity & Separation of Concerns

Presentation, content, styling, and logic MUST be cleanly separated.
Content SHOULD be decoupled from layout so it can be sourced from static
files, a CMS, or an API in the future without restructuring components.
Utility functions, hooks, and services MUST live in clearly designated
locations.

### IX. Type Safety

TypeScript MUST be used across the entire codebase. Explicit types MUST be
preferred over `any`. Shared interfaces and types MUST be co-located or
centralized depending on scope. Type safety MUST extend to component
props, API contracts, and configuration.

### X. Content as a First-Class Concern

Content organization MUST support professional storytelling across data,
software development, and analytics domains. Content sections — projects,
skills, study journey, metrics, case studies, professional background,
experiments, insights — MUST be structured for clarity, authority, and
visual appeal. Content presentation MUST communicate credibility and
technical depth without visual clutter.

### XI. Simplicity & YAGNI

Start simple. Do not over-engineer. Do not add abstraction layers,
configuration systems, or infrastructure that is not required by a current
feature. Complexity MUST be justified by a concrete, present need — not a
hypothetical future one.

## Design Standards

- **Typography**: MUST establish a clear type scale with no more than 3–4
  font sizes per context. Font choices MUST balance personality with
  readability.
- **Spacing**: MUST use a consistent spacing scale (e.g., 4px or 8px
  base). Whitespace is a design tool, not wasted space.
- **Color**: MUST define a constrained palette. Accent colors MUST be used
  sparingly for emphasis. Dark/light mode SHOULD be supported.
- **Layout**: MUST use a grid or layout system consistently. Content
  density MUST be controlled — never cramped.
- **Navigation**: MUST feel fluid, intuitive, and distinctive. Navigation
  patterns MUST be consistent across all pages.
- **Interactive elements**: MUST elevate the experience and create delight
  without harming usability. Hover states, focus indicators, and
  transitions MUST be intentional.
- **Design system**: All design decisions MUST be codified as tokens,
  variables, or constants early in the project.

## Technology Guidelines

These are directional — not locked decisions. Specs MAY override with
justification.

- **Framework**: Prefer a React-based ecosystem (e.g., Next.js) for
  component-driven development and SSR/SSG capabilities.
- **Language**: TypeScript by default — no exceptions without explicit
  justification.
- **Styling**: Favor a scalable approach (e.g., Tailwind CSS, CSS Modules
  with design tokens, or equivalent). Avoid CSS-in-JS solutions with heavy
  runtime cost.
- **Build**: Prefer modern build tooling optimized for fast dev feedback
  and small production bundles.
- **Architecture**: Structure MUST support future backend integration
  without requiring frontend rewrites.

## Performance Standards

- Initial page load MUST target sub-2s LCP on 4G connections.
- Cumulative Layout Shift (CLS) MUST remain below 0.1.
- Animations MUST maintain 60fps. Jank-inducing layouts or repaints MUST
  be identified and eliminated.
- Images MUST use modern formats (WebP/AVIF) with responsive sizing.
  Fonts MUST be subset and preloaded.
- Unused JavaScript MUST be eliminated through tree-shaking and code
  splitting.

## Accessibility Standards

- Semantic HTML elements MUST be used over generic `div`/`span` wrappers.
- All images MUST have descriptive `alt` text. Decorative images MUST use
  empty `alt=""`.
- Focus management MUST be correct for modals, drawers, and dynamic
  content.
- ARIA attributes MUST be used only when semantic HTML is insufficient —
  never as a substitute for proper structure.
- Accessibility MUST be validated with automated tooling (e.g., axe-core)
  and manual keyboard testing.

## SEO & Web Best Practices

- Every page MUST have unique, descriptive `<title>` and
  `<meta description>` tags.
- Structured data (JSON-LD) SHOULD be used for person, projects, and
  articles where applicable.
- URLs MUST be clean, human-readable, and stable.
- Open Graph and Twitter Card metadata MUST be present for shareability.
- The site MUST be crawlable and indexable by search engines.

## Future-Readiness

- The architecture MUST allow backend integration (API routes, database,
  auth) without restructuring the frontend.
- Content MUST be separable from presentation so a CMS, headless API, or
  database can replace static content later.
- The codebase MUST support adding dashboards, analytics panels, or
  dynamic content sections without architectural changes.
- Data fetching patterns MUST be abstracted behind service layers so the
  source can change transparently.

## Code & Project Organization

- Folder structure MUST be clear, consistent, and documented in the
  implementation plan.
- Naming conventions MUST be established early and enforced: PascalCase
  for components, camelCase for utilities and hooks, kebab-case for files
  and routes.
- Reusable components MUST live in a shared directory. Page-specific
  components MUST be co-located with their page.
- Design primitives (tokens, constants, theme) MUST be centralized.
- Configuration (env vars, feature flags) MUST be isolated from
  application logic.

## Testing & Quality

- Linting (ESLint) and formatting (Prettier or equivalent) MUST be
  configured and enforced from the start.
- Unit tests SHOULD cover utility functions, hooks, and complex logic.
- Integration tests SHOULD cover critical user flows.
- Visual regression testing SHOULD be considered for key pages.
- Definition of done for any feature MUST include: functional correctness,
  responsive behavior, accessibility compliance, and performance
  validation.

## Non-Goals

The following are explicitly NOT priorities for this project:

- **Over-engineering**: No premature abstraction layers, plugin systems, or
  configuration frameworks.
- **Premature backend complexity**: No databases, auth systems, or server
  infrastructure until a concrete feature demands them.
- **Heavy frameworks without clear benefit**: No state management
  libraries, form libraries, or routing solutions beyond what the chosen
  framework provides unless justified.
- **Excessive animation**: Motion that reduces clarity, increases load
  time, or harms usability MUST NOT be added regardless of visual appeal.
- **Pixel-perfect cross-browser parity**: Graceful degradation is
  acceptable. Polyfills for non-critical visual features are not required.

## Governance

This constitution is the highest-authority document for the Panini
project. All specifications, plans, and implementations MUST comply with
its principles.

**Amendment procedure**:

1. Propose the change with rationale in a pull request modifying this file.
2. Document what principle is added, modified, or removed and why.
3. Update the version number following semantic versioning:
   - MAJOR: Principle removal or backward-incompatible redefinition.
   - MINOR: New principle or materially expanded guidance.
   - PATCH: Clarification, wording, or non-semantic refinement.
4. Update the `Last Amended` date.
5. Propagate changes to dependent templates if affected.

**Compliance**:

- All feature specs MUST reference applicable principles.
- All implementation plans MUST include a Constitution Check gate.
- Code reviews SHOULD verify compliance with relevant principles.
- Complexity beyond what a principle allows MUST be explicitly justified.

**Version**: 1.0.0 | **Ratified**: 2026-04-01 | **Last Amended**: 2026-04-01

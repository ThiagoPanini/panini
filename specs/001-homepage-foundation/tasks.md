# Tasks: Homepage Foundation

**Input**: Design documents from `/specs/001-homepage-foundation/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, quickstart.md

**Tests**: Test tasks are included. Tests cover content validation (unit),
homepage rendering and interaction (integration), and accessibility
(automated a11y scan).

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup

**Purpose**: Project initialization, tooling, and configuration

- [x] T001 Initialize Next.js 15 project with TypeScript strict mode, App Router, and static export (`output: 'export'`) in the repository root
- [x] T002 Install and configure Tailwind CSS 4 with CSS-native `@theme` configuration in `src/app/globals.css`
- [x] T003 [P] Configure ESLint with Next.js recommended rules and Prettier for code formatting
- [x] T004 [P] Configure Vitest for unit testing with TypeScript support
- [x] T005 [P] Configure Playwright for integration testing with axe-core (`@axe-core/playwright`) for accessibility

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Design system tokens, content type definitions, shared
components, and font setup that ALL user stories depend on

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Define all TypeScript content interfaces (`ProfessionalProfile`, `SocialLink`, `ExpertiseArea`, `ProjectEntry`, `StudyMilestone`, `ProfessionalMetric`, `NavigationItem`) in `src/types/content.ts` per data-model.md
- [x] T007 [P] Create shared utility functions (`cn` class merger helper) in `src/lib/utils.ts`
- [x] T008 Set up design tokens as CSS custom properties in `src/app/globals.css`: color palette (neutral-dominant + accent), type scale (xs through 4xl), spacing scale (4px base), container widths, and WCAG-compliant contrast values
- [x] T009 Configure root layout in `src/app/layout.tsx`: Geist font via `next/font/local`, global metadata (title, description, Open Graph, Twitter Card), HTML lang attribute, and body class setup
- [x] T010 [P] Create reusable `Section` wrapper component in `src/components/layout/Section.tsx` with semantic `<section>` element, `id` prop for anchor navigation, consistent vertical padding (80–120px desktop, 48–64px mobile), and max-width container
- [x] T011 [P] Create `AnimatedSection` wrapper component in `src/components/ui/AnimatedSection.tsx` using Framer Motion `whileInView` for fade-in + translate-up entrance, with `useReducedMotion` check to disable animation when preferred

**Checkpoint**: Foundation ready — design tokens, types, font, layout, and shared components in place

---

## Phase 3: User Story 1 — First Impression & Professional Identity (Priority: P1) MVP

**Goal**: A visitor lands on the homepage and immediately understands who
the professional is, their core domains, and their value proposition.
The hero section is visually striking, minimal, and above the fold.

**Independent Test**: Load the homepage and verify the hero section renders
with name, role descriptor, value proposition, and domain identifiers
across desktop and mobile viewports.

### Implementation for User Story 1

- [x] T012 [US1] Create professional profile content data in `src/data/profile.ts` with name, role, tagline, summary, domains (3+), email, and socialLinks — typed as `ProfessionalProfile`
- [x] T013 [US1] Create `HeroSection` component in `src/components/sections/HeroSection.tsx`: displays name (h1), role descriptor, value proposition tagline, and domain labels. Full-viewport height on desktop, strong typography, entrance animation via `AnimatedSection`, responsive layout (mobile-first)
- [x] T014 [US1] Create initial `src/app/page.tsx` composing `HeroSection` as the first section on the homepage

**Checkpoint**: Homepage loads with a polished, functional hero section — MVP of identity presentation

---

## Phase 4: User Story 2 — Content Exploration via Scrolling (Priority: P1)

**Goal**: A visitor scrolls down from the hero and explores a curated
sequence of content sections: professional summary, areas of expertise,
selected projects, study journey, metrics/indicators, and contact CTA.

**Independent Test**: Scroll through the full homepage and verify each
section renders with content, layout, and visual treatment. Each section
is visually distinct and well-spaced.

### Content Data for User Story 2

- [x] T015 [P] [US2] Create expertise areas content in `src/data/expertise.ts` (3+ entries) typed as `ExpertiseArea[]`
- [x] T016 [P] [US2] Create selected projects content in `src/data/projects.ts` (3+ entries) typed as `ProjectEntry[]`
- [x] T017 [P] [US2] Create study journey milestones content in `src/data/journey.ts` typed as `StudyMilestone[]`
- [x] T018 [P] [US2] Create professional metrics content in `src/data/metrics.ts` (4+ entries) typed as `ProfessionalMetric[]`

### UI Primitives for User Story 2

- [x] T019 [P] [US2] Create `ExpertiseCard` component in `src/components/ui/ExpertiseCard.tsx`: displays title, description, and optional icon with hover interaction
- [x] T020 [P] [US2] Create `ProjectCard` component in `src/components/ui/ProjectCard.tsx`: displays title, description, tags, optional link and image, featured highlight treatment
- [x] T021 [P] [US2] Create `JourneyItem` component in `src/components/ui/JourneyItem.tsx`: displays title, description, institution, and period in a timeline-style layout
- [x] T022 [P] [US2] Create `MetricCard` component in `src/components/ui/MetricCard.tsx`: displays label, value (large emphasis), and optional context

### Section Components for User Story 2

- [x] T023 [US2] Create `AboutSection` component in `src/components/sections/AboutSection.tsx`: renders professional summary from profile data, wrapped in `Section` + `AnimatedSection`
- [x] T024 [US2] Create `ExpertiseSection` component in `src/components/sections/ExpertiseSection.tsx`: renders expertise cards in a responsive grid with staggered entrance animation
- [x] T025 [US2] Create `ProjectsSection` component in `src/components/sections/ProjectsSection.tsx`: renders project cards in a responsive grid with staggered entrance animation
- [x] T026 [US2] Create `JourneySection` component in `src/components/sections/JourneySection.tsx`: renders study milestones in a vertical timeline layout with staggered entrance animation
- [x] T027 [US2] Create `MetricsSection` component in `src/components/sections/MetricsSection.tsx`: renders metric cards in a responsive row/grid with entrance animation
- [x] T028 [US2] Create `ContactSection` component in `src/components/sections/ContactSection.tsx`: renders call-to-action with at least one contact method (email/LinkedIn) and social links
- [x] T029 [US2] Compose all content sections into `src/app/page.tsx` in narrative order: Hero → About → Expertise → Projects → Journey → Metrics → Contact

**Checkpoint**: Full homepage scrollable with all content sections rendered, visually distinct, and animated

---

## Phase 5: User Story 3 — Navigation Structure (Priority: P2)

**Goal**: A visitor can use a persistent navigation to understand the
portfolio's scope and jump to any section. Navigation works on desktop
(horizontal links) and mobile (collapsible menu). Links scroll smoothly
to on-page sections.

**Independent Test**: Interact with navigation on desktop and mobile.
Verify all nav items are visible, responsive, in-page links scroll
smoothly, and mobile menu opens/closes correctly.

### Implementation for User Story 3

- [x] T030 [US3] Create navigation items content in `src/data/navigation.ts` typed as `NavigationItem[]` with at least 5 entries mapping to section anchors (Home, About, Projects, Journey, Contact)
- [x] T031 [US3] Create `Header` component in `src/components/layout/Header.tsx`: sticky header with site name/logo, desktop navigation links, mobile menu toggle button. Active section highlighting via scroll position. Smooth scroll on anchor clicks via CSS `scroll-behavior: smooth`
- [x] T032 [US3] Create `MobileMenu` component in `src/components/layout/MobileMenu.tsx`: slide-out overlay menu with Framer Motion `AnimatePresence` for mount/unmount animation, navigation links, close button, focus trap, and body scroll lock
- [x] T033 [P] [US3] Create `SocialLink` component in `src/components/ui/SocialLink.tsx`: renders social platform link with icon and accessible label
- [x] T034 [US3] Create `Footer` component in `src/components/layout/Footer.tsx`: copyright text, social links row using `SocialLink`, and secondary navigation links
- [x] T035 [US3] Integrate `Header` and `Footer` into `src/app/layout.tsx` (or `src/app/page.tsx`) wrapping the page content

**Checkpoint**: Full navigation functional — desktop links, mobile menu, smooth scroll, sticky header, and footer all working

---

## Phase 6: User Story 4 — Responsive & Accessible Experience (Priority: P2)

**Goal**: The homepage is fully functional, visually coherent, and
accessible across all devices and assistive technologies.

**Independent Test**: Load the homepage at 320px, 768px, 1024px, 1440px,
and 2560px. Navigate entirely via keyboard. Run automated accessibility
scan with zero critical violations.

### Implementation for User Story 4

- [x] T036 [US4] Add structured data (JSON-LD `Person` schema) and finalize SEO metadata (canonical URL, refined Open Graph/Twitter Card tags) in `src/app/page.tsx` and `src/app/layout.tsx`
- [x] T037 [US4] Responsive audit and fixes: verify all sections at 320px, 768px, 1024px, 1440px, 2560px. Fix grid breakpoints, typography scaling, image sizing, touch target sizes (minimum 44x44px), and container overflow across all components
- [x] T038 [US4] Accessibility audit and fixes: verify semantic HTML (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`), heading hierarchy (single h1, logical h2/h3), alt text on all images, visible focus indicators on all interactive elements, ARIA labels where semantic HTML is insufficient
- [x] T039 [US4] Implement `prefers-reduced-motion` support: verify `AnimatedSection` disables animation, verify `MobileMenu` transitions respect preference, verify no unhandled CSS animations remain. Add a `useMotionPreference` utility in `src/lib/utils.ts` if needed

**Checkpoint**: Homepage passes responsive and accessibility quality gates across all viewports and input methods

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Testing, production readiness, and final quality validation

### Testing

- [x] T040 [P] Write content data validation unit tests in `tests/unit/content.test.ts`: verify all data files conform to TypeScript interfaces, enforce minimum entry counts (3 expertise, 3 projects, 4 metrics, 3 domains), validate URL formats, and ensure no empty required fields
- [x] T041 [P] Write homepage integration tests in `tests/integration/homepage.spec.ts` via Playwright: verify all 7 sections render, navigation smooth-scroll works, mobile menu opens/closes, all links are functional, page renders at 320px and 1440px viewports
- [x] T042 [P] Write accessibility tests in `tests/accessibility/a11y.spec.ts` via Playwright + axe-core: full-page scan for zero critical/serious violations, keyboard navigation flow (tab through all interactive elements), heading hierarchy validation

### Production Readiness

- [x] T043 Run production build (`npm run build`), verify static export output, check bundle size (first-load JS <100KB gzipped), and verify no TypeScript or linting errors
- [x] T044 Run quickstart.md validation: follow all steps in `specs/001-homepage-foundation/quickstart.md` end-to-end to confirm setup, dev server, build, and all quality check commands work correctly

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Foundational. No dependencies on other stories
- **US2 (Phase 4)**: Depends on Foundational + US1 (needs page.tsx from T014)
- **US3 (Phase 5)**: Depends on Foundational. Can run in parallel with US2
- **US4 (Phase 6)**: Depends on US1, US2, and US3 (audits all content)
- **Polish (Phase 7)**: Depends on all user stories being complete

### Within Each User Story

- Content data files before section components (components import data)
- UI primitives before section components (sections compose primitives)
- Section components before page composition (page imports sections)

### Parallel Opportunities

**Phase 1** (after T001, T002):
```
T003, T004, T005 → all parallel (independent config files)
```

**Phase 2** (after T006):
```
T007, T010, T011 → parallel (independent files)
T008, T009 → sequential (both touch app/ globals but independent concerns)
```

**Phase 4** (after Phase 2):
```
T015, T016, T017, T018 → all parallel (independent data files)
T019, T020, T021, T022 → all parallel (independent UI components)
T023–T028 → sequential after their data + primitive dependencies
```

**Phase 5** can start in parallel with Phase 4 (after Phase 2):
```
T030 → T031 → T032 → T034 → T035 (sequential within US3)
T033 → parallel with T031 (independent file)
```

**Phase 7**:
```
T040, T041, T042 → all parallel (independent test files)
T043 → after all tests pass
T044 → after T043
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (hero section)
4. **STOP and VALIDATE**: Hero section renders, looks polished, is responsive
5. This is a deployable MVP — a landing page with strong identity presentation

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Hero section live (MVP!)
3. Add User Story 2 → Full content sections scrollable
4. Add User Story 3 → Navigation, header, footer, mobile menu
5. Add User Story 4 → Accessibility and responsive hardening
6. Polish → Tests, production build, validation

### Recommended Execution Order

For a single developer working sequentially:

```
Phase 1 → Phase 2 → US1 → US2 → US3 → US4 → Polish
```

For parallel execution (two streams after Phase 2):

```
Stream A: US1 → US2 → US4
Stream B: US3
→ Merge → Polish
```

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Content data files use placeholder content — real content is authored or provided separately
- All animations must respect `prefers-reduced-motion` — verify at US4 checkpoint

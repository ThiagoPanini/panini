# Quickstart: Homepage Foundation

**Feature**: `001-homepage-foundation`
**Date**: 2026-04-01

## Prerequisites

- Node.js 20+ (LTS)
- npm 10+ (or pnpm 9+)
- Git

## Setup

```bash
# Clone and enter the project
git clone <repository-url>
cd panini

# Install dependencies
npm install

# Start development server
npm run dev
```

The development server starts at `http://localhost:3000`.

## Project Structure

```
src/
├── app/                  # Next.js App Router pages and layouts
│   ├── layout.tsx        # Root layout (fonts, metadata, providers)
│   ├── page.tsx          # Homepage (composes section components)
│   └── globals.css       # Tailwind + design tokens
├── components/           # React components
│   ├── layout/           # Header, Footer, MobileMenu, Section
│   ├── sections/         # Homepage sections (Hero, About, etc.)
│   └── ui/               # Reusable UI primitives (cards, links)
├── data/                 # Static content (TypeScript exports)
├── lib/                  # Shared utilities
└── types/                # TypeScript interfaces
```

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build static site for production |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Run Prettier |
| `npm run format:check` | Check formatting without modifying |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run test` | Run Vitest unit tests |
| `npm run test:e2e` | Run Playwright integration tests |
| `npm run test:a11y` | Run accessibility tests |

## Editing Content

All homepage content lives in `src/data/`. Edit these files to change
what appears on the page:

- `profile.ts` — Name, role, tagline, summary, social links
- `expertise.ts` — Areas of expertise
- `projects.ts` — Selected projects
- `journey.ts` — Study milestones
- `metrics.ts` — Professional indicators
- `navigation.ts` — Navigation menu items

Each file exports typed data. TypeScript will catch schema errors at
compile time.

## Adding a New Section

1. Create the data file in `src/data/` with typed content
2. Define the type in `src/types/content.ts`
3. Create the section component in `src/components/sections/`
4. Add it to `src/app/page.tsx` in the desired order
5. Add a navigation entry in `src/data/navigation.ts`

## Building for Production

```bash
npm run build
```

This generates a static export in the `out/` directory. The output is
plain HTML/CSS/JS files deployable to any static hosting service
(Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## Quality Checks

Before considering work complete, verify:

1. **Type safety**: `npm run typecheck` — 0 errors
2. **Linting**: `npm run lint` — 0 errors
3. **Tests**: `npm run test && npm run test:e2e` — all pass
4. **Accessibility**: `npm run test:a11y` — 0 critical violations
5. **Responsiveness**: Check at 320px, 768px, 1024px, 1440px in browser
6. **Performance**: Run Lighthouse on production build — score ≥ 90

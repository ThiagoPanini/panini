# Data Model: Homepage Foundation

**Feature**: `001-homepage-foundation`
**Date**: 2026-04-01

## Overview

All content for the homepage is represented as typed TypeScript
interfaces. In this increment, data is stored as static exports in
`src/data/` files. The interfaces defined here serve as the contract
between content and components — when a backend/CMS is introduced later,
data fetching functions will return these same types.

## Entities

### ProfessionalProfile

Represents the site owner's identity and primary information.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | `string` | Yes | Full professional name |
| role | `string` | Yes | Primary role descriptor (e.g., "Data & Software Engineer") |
| tagline | `string` | Yes | Concise value proposition (1–2 sentences) |
| summary | `string` | Yes | Professional summary paragraph |
| domains | `string[]` | Yes | Core domain labels (e.g., ["Data", "Development", "Analytics"]) |
| email | `string` | No | Contact email address |
| socialLinks | `SocialLink[]` | Yes | Social/professional profile links |

### SocialLink

A link to an external professional profile.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| platform | `string` | Yes | Platform name (e.g., "GitHub", "LinkedIn") |
| url | `string` | Yes | Full URL to the profile |
| label | `string` | Yes | Accessible label for the link |

### ExpertiseArea

Represents a domain of professional expertise.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | `string` | Yes | Domain name (e.g., "Data Engineering") |
| description | `string` | Yes | Brief description of expertise in this area |
| icon | `string` | No | Icon identifier or emoji for visual differentiation |

### ProjectEntry

A portfolio project displayed on the homepage.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | `string` | Yes | Project name |
| description | `string` | Yes | Brief project description (1–3 sentences) |
| tags | `string[]` | Yes | Domain/technology tags |
| url | `string` | No | External link (GitHub, live demo, etc.) |
| image | `string` | No | Path to project thumbnail/screenshot |
| featured | `boolean` | No | Whether to highlight this project visually |

### StudyMilestone

A milestone in the professional's learning journey.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | `string` | Yes | Milestone title (e.g., degree, certification, course) |
| description | `string` | No | Brief context or achievement description |
| institution | `string` | No | Institution or platform name |
| period | `string` | Yes | Time period or date (e.g., "2020–2022", "2023") |

### ProfessionalMetric

A quantitative indicator of professional achievement.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| label | `string` | Yes | Metric label (e.g., "Years of Experience") |
| value | `string` | Yes | Display value (string to support "10+", "50K", etc.) |
| context | `string` | No | Optional clarification or unit |

### NavigationItem

A navigation link in the header.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| label | `string` | Yes | Display text |
| href | `string` | Yes | Target URL or anchor (e.g., "#projects") |
| isExternal | `boolean` | No | Whether this links to a future page (not yet built) |

## Relationships

```text
ProfessionalProfile
├── has many → SocialLink
├── has many → domains (string[])
│
ExpertiseArea[]        (standalone list, ordered by display priority)
ProjectEntry[]         (standalone list, ordered by display priority)
StudyMilestone[]       (standalone list, ordered chronologically)
ProfessionalMetric[]   (standalone list, ordered by display priority)
NavigationItem[]       (standalone list, ordered by menu position)
```

All entities are flat — no nested relationships or foreign keys. Each
content domain is independent, which supports the separation of concerns
principle and simplifies future migration to independent API endpoints
or CMS content types.

## Validation Rules

- `ProfessionalProfile.domains` MUST contain at least 3 entries.
- `ProfessionalProfile.socialLinks` MUST contain at least 1 entry.
- All `url` fields MUST be valid URLs (starting with `http://` or `https://`).
- All `href` fields in `NavigationItem` MUST start with `#` (anchor) or `/` (route).
- `ProjectEntry` array MUST contain at least 3 entries.
- `ProfessionalMetric` array MUST contain at least 4 entries.
- `ExpertiseArea` array MUST contain at least 3 entries.
- All required string fields MUST be non-empty.

## State Transitions

No state transitions apply. All content is static and read-only in this
increment. Content is loaded at build time and does not change at
runtime.

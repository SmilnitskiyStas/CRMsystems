# Dashboard Foundation

## Scope

This document records the first implemented screen of the web app: `Dashboard`.

The dashboard establishes the UI baseline for the rest of the CRM system and aligns with the visual direction confirmed from the image references in `img/`.

## Why Dashboard First

The dashboard is the best first page because it forces the initial implementation of:

- shell layout
- navigation
- top header
- KPI cards
- chart containers
- status pills
- activity list patterns
- urgency-focused information hierarchy

These patterns will be reused by:

- batches
- notifications
- analytics
- users
- products
- store layout

## Implemented Structure

The current dashboard contains:

- app shell with dark sidebar
- page header with search, notifications, and user profile
- overview section heading
- KPI cards
- expiry-risk-by-store chart
- cases-by-status chart
- common actions list
- urgent items list
- recent activity list

## Styling Decisions

- CSS variables are defined in `apps/web/src/styles.css`
- The dashboard uses brandbook color tokens instead of page-local colors
- Components are implemented with reusable class patterns rather than one-off inline styling

## Current Data Mode

The first version uses static mock data in `apps/web/src/App.tsx`.

This is intentional for the first iteration because:

- there is no backend yet
- we need to validate the information hierarchy first
- the user requested the site build to start from the visual reference

## Rendering Strategy

The dashboard is now implemented in a static-generation-friendly structure using `Next.js`.

Reason:

- the user explicitly requires SSG
- Google and other crawlers need direct HTML visibility
- we need page-level metadata and a scalable SEO baseline from the first screen

The dashboard entry point is now:

- `apps/web/app/page.tsx`

## Next Recommended Pages

After dashboard, the highest-value pages to implement next are:

1. `Product Intake`
2. `Batches`
3. `Store Layout`

That order keeps the work aligned with the main business flow:

`product intake -> batch tracking -> expiry workflow -> physical location visibility`

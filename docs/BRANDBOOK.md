# CRM_Systems Brandbook

## Purpose

This brandbook defines the first visual system for the `CRM_Systems` web app so every new page follows the same operational UI language.

Implementation baseline for the current iteration:

- `Next.js` with static generation
- `React`
- `TypeScript`
- `Tailwind CSS`

The product is not a marketing site. It is an internal retail operations CRM focused on:

- inventory visibility
- batch tracking
- expiry control
- Telegram-driven workflows
- user accountability
- actionable dashboards

## Design Principles

1. Build for operations first.
   Dense information is acceptable if readability stays high.
2. Prefer clarity over decoration.
   Data, states, actions, and accountability must always be obvious.
3. Keep one visual grammar across all modules.
   The dashboard, forms, tables, layout map, logs, and settings must feel like one system.
4. Use color as a state signal, not as ornament.
   Warning, critical, completed, and escalated states must be instantly scannable.
5. Preserve a calm SaaS look.
   The UI should feel professional, modern, and steady under daily use.

## Product Personality

- Serious
- Clean
- Operational
- Trustworthy
- Structured
- Calm under pressure

## Layout System

- App shell: dark left sidebar + light main workspace
- Content surface: white cards on soft cool-gray background
- Cards: rounded, lightly elevated, generous internal spacing
- Headers: clear page title + short functional subtitle
- Preferred page structure:
  - page heading
  - KPI row
  - primary data section
  - supporting insights / logs / detail panels

## Color Tokens

### Core Surfaces

- `--bg-app`: `#f4f7fb`
- `--bg-surface`: `#ffffff`
- `--bg-surface-subtle`: `#f9fbfd`
- `--bg-sidebar`: `#0f172a`
- `--bg-sidebar-active`: `#27b3a7`
- `--bg-border`: `#d9e3ef`

### Typography

- `--text-primary`: `#0f172a`
- `--text-secondary`: `#526277`
- `--text-muted`: `#7b8a9b`
- `--text-inverse`: `#f8fafc`

### Accents

- `--accent-teal`: `#27b3a7`
- `--accent-teal-strong`: `#179287`
- `--accent-blue`: `#3b82f6`
- `--accent-violet`: `#8b5cf6`
- `--accent-amber`: `#f59e0b`
- `--accent-rose`: `#fb7185`
- `--accent-red`: `#ef4444`
- `--accent-green`: `#22c55e`

### Semantic Status

- info: `#3b82f6`
- success: `#22c55e`
- warning: `#f59e0b`
- critical: `#ef4444`
- review/discussion: `#8b5cf6`

## Typography

Current base stack:

- `Inter`
- fallback: `"Segoe UI", sans-serif`

Usage:

- Page title: bold, large, high contrast
- Section title: medium-large, clear
- Card title: medium
- Metadata: subdued secondary text
- Labels and status captions: compact and consistent

## Border Radius

- Card radius: `24px`
- Inputs / controls: `14px`
- Pills / statuses: fully rounded

## Shadows

- Cards use soft elevation only
- Avoid dramatic shadows or glassmorphism

## Component Rules

### Sidebar

- Dark background
- One active item at a time
- Active item uses teal fill
- Icons stay simple and functional

### Cards

- White background
- Thin cool border
- Soft shadow
- Internal padding should stay consistent across page types

### Tables

- Prioritize scanability
- Use muted headers
- Keep row actions compact
- Statuses should be shown as pills, not plain text

### Forms

- Labels above inputs
- Warnings and required states must be obvious
- Primary action stays visually dominant

### Buttons

- `btn-primary`: main CTA such as create, save, approve
- `btn-secondary`: neutral secondary action inside working flows
- `btn-utility`: service action for back, close, cancel, request more info, and similar support controls

Button rule:

- do not style page-level buttons ad hoc
- reuse one of the shared button classes from `app/globals.css`
- if a new button type is truly needed, add it to the global system first

### Badges and Status Pills

- Use only semantic tones
- Do not invent new one-off colors per page
- Critical and overdue share the red family
- Pending uses amber
- Completed uses green
- Review/discussion uses violet

## Dashboard Rules

- First row must answer "what needs attention now?"
- KPIs should be short and numeric
- Charts should be understandable without hovering
- Urgent items and recent activity must stay visible on the first screen

## Store Layout Rules

- Layout canvas stays clean and grid-based
- Shelf and zone colors communicate state
- The right-side detail panel should always explain why a zone is highlighted
- Physical location and product accountability must both be visible

## Documentation Rule

Any new page should document:

- purpose
- key user actions
- reused brandbook tokens or patterns
- any new component or status introduced

## Frontend Rule

- New pages should be built as statically generated pages where possible
- Metadata must be defined per page for search engines and sharing
- Styling should use `Tailwind CSS` with shared tokens from the theme
- Avoid page-local color drift; extend the central theme first

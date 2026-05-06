# I18N Foundation

## Purpose

This document defines the first multilingual foundation for `CRM_Systems`.

The project now uses locale-based routing and translation dictionaries from the beginning so future pages do not need structural rework.

## Current Locales

- `uk`
- `en`

Default product direction:

- primary business language: `uk`
- secondary language: `en`

## Routing Strategy

The site uses locale prefixes in routes:

- `/uk`
- `/en`
- `/uk/products`
- `/en/products`

This approach is compatible with static generation and search engine indexing because each locale gets its own prerendered HTML.

## Dictionary Structure

Translations are stored in JSON files:

- `apps/web/messages/uk.json`
- `apps/web/messages/en.json`

We use grouped keys by feature area, for example:

- `appShell`
- `dashboard`
- `products`

Nested grouping is preferred over flat key sprawl.

## Runtime Access

Locale helpers live in:

- `apps/web/lib/i18n.ts`

This file provides:

- supported locales
- locale type
- dictionary loader
- locale validation

## Rules

1. Do not hardcode UI strings directly in page components.
2. Add new text to both locale files in the same change.
3. Keep key names stable and feature-based.
4. Localize page metadata too, not only visible UI text.
5. Reuse existing groups before creating new top-level namespaces.

## Current Scope

The following are already localized:

- app shell
- dashboard
- products page
- language landing page

## Next Steps

As new pages are built, each one should:

- add its keys to both dictionaries
- expose localized metadata
- use the locale-aware route structure
- avoid embedding fallback strings inside JSX

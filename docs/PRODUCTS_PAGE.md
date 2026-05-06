# Products Page

## Purpose

The `Products` page is the catalog management screen for `CRM_Systems`.

It gives users one place to:

- view all products
- search by name, article, or barcode
- filter by category
- create new catalog entries

## Current Scope

This first implementation includes:

- reusable app shell navigation
- product KPI summary cards
- searchable product table
- category filter
- client-side modal for adding a new product
- duplicate barcode validation

## Data Mode

The current page uses in-memory client-side mock data.

That means:

- products are visible immediately in the UI
- new products can be added during the session
- data is not yet persisted to a backend or database

This is acceptable for the current iteration because the UI flow and design system are the current priority.

## Reused Brandbook Patterns

- dark sidebar shell
- light content workspace
- rounded white cards
- operational table layout
- semantic status pills
- teal primary action gradient
- compact filters and search controls

## Next Expected Upgrade

To make this page production-capable, the next backend-facing step should add:

- persistent product storage
- server actions or API handlers
- barcode uniqueness validation at the data layer
- edit product flow
- active/inactive toggling with audit logging

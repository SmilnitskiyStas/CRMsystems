# Analytics Page

## Purpose

The `Analytics` module gives management a compact operational view of:

- expiry risk by store
- overdue and escalated case volume
- average resolution time
- category-level pressure
- staff response and activity

It is designed as a management layer above `Dashboard`, `Batches`, `Stores`, and `Notifications`.

## Included Screen

- store filter
- period filter
- KPI cards
- store-level risk section
- resolution funnel
- category risk section
- staff activity section

## Current Data Mode

This implementation uses client-side mock analytics data.

The current version already supports:

- filtering by store
- switching the reporting period label
- summary metrics for the current filter scope
- visual comparison of stores, categories, and employee activity

## Visual Rules Reused

- `AppShell` layout
- `card-surface` for all content blocks
- compact page padding `px-3.5 py-3.5 md:px-3.5`
- semantic color mapping for warning, escalated, overdue, and success states

## Next Expected Upgrade

To make the module production-ready, the next steps should add:

- real aggregated backend analytics
- date range picker with actual recalculation
- export to CSV / PDF
- links from analytics widgets to filtered `Batches`, `Stores`, and `Activity Log`
- trend comparison against previous periods

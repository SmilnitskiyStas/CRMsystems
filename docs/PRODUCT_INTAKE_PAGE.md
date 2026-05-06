# Product Intake Page

## Purpose

The `Product Intake` module covers the operational flow of receiving products into a store:

- scan or enter a barcode
- match or create product details
- add the product into an open batch
- create multiple batches for the same store and day
- track who opened, edited, and closed the batch

It is one of the core daily-use screens in the CRM.

## Included Screen

- store and delivery date filters
- product intake form
- barcode lookup state
- batch management block
- current batch items table
- batch history panel
- activity timeline
- user accountability summary

## Current Data Mode

This implementation uses client-side mock data and local UI state.

The current version already supports:

- selecting a store and delivery date
- barcode lookup against a mock product catalog
- creating a new batch
- opening and closing a batch
- adding products into the selected open batch
- viewing current batch items
- reviewing recent intake activity

## Visual Rules Reused

- `AppShell` layout
- `card-surface` for operational blocks
- `btn-primary`, `btn-secondary`, and `btn-utility`
- compact spacing aligned with `Analytics`, `Notifications`, and `Settings`

## Next Expected Upgrade

To make the module production-ready, the next steps should add:

- shared product catalog data layer
- backend persistence for batches and batch items
- barcode scanner device integration
- edit and remove actions for current batch items
- role-based restrictions for batch closing and reopening

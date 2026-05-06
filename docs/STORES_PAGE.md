# Stores Page

## Purpose

The `Stores` module shows retail store locations in a card-based layout aligned with the approved reference:

- `img/crm_systems-stores.png`

## Included Screen

- store locations grid
- store detail page
- compact search field
- add store modal
- status indicators for active and inactive stores
- bottom risk row with:
  - batches count
  - overdue marker
  - escalated marker
- problematic batch list for each store
- direct navigation from store to batch details

## Current Data Mode

This implementation uses client-side mock data.

The current version already supports:

- searching by store name, code, address, and responsible manager
- adding a new store through the modal
- validating required fields
- preventing duplicate store codes
- opening a store detail page
- reviewing problematic batches per store
- navigating from a store problem row into batch details

## Design Notes

The page intentionally stays close to the approved mockup:

- no extra summary cards above the grid
- strong focus on store cards
- compact search field width
- right-aligned `Add Store` action

## Next Expected Upgrade

To make the module production-ready, the next steps should add:

- persistent store creation
- store editing
- store-level filters by status
- linking stores to batches, users, and layouts from shared data
- role-based permission checks for store management

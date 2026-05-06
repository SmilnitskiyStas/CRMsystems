# Batches Page

## Purpose

The `Batches` module covers the operational registry of product batches and the detailed review screen for one specific batch.

It follows the approved visual references from `img/`:

- `crm_systems-batches.png`
- `crm_systems-batches-batch-details.png`
- `crm_systems-batches-batch-details-more-info.png`

## Included Screens

- batch registry list
- batch detail page
- escalation state for discussion-required cases
- activity timeline panel
- notifications panel
- controlled batch editing for authorized roles only

## Current Data Mode

This implementation uses static mock data.

The goal of this iteration is visual and structural parity with the approved mockups:

- table layout
- status pills
- action badges
- detail layout
- escalation block
- edit/save/cancel flow for batch operations

## Access Model

The batch detail page is prepared for role-based editing.

- `admin` can edit batch operational fields
- `store_manager` can edit batch operational fields
- `manager` is read-only
- `user` is read-only

Current editable fields in the prototype:

- batch status
- action taken
- employee note
- discussion required flag
- admin decision

At this stage, edits are stored only in local page state to validate the UX and permission model before backend persistence is connected.

## Next Expected Upgrade

To make the module production-ready, the next steps should add:

- real batch records from the data layer
- filter state tied to live queries
- actions linked to workflow state
- admin decision persistence
- permission checks from real authenticated user roles
- activity and notification logs from the backend

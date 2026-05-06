# Users Page

## Purpose

The `Users` module provides an internal employee directory for `CRM_Systems`.

It follows the approved visual reference:

- `img/crm_systems-users.png`

## Included Screen

- user directory table
- search by name, email, store, and Telegram ID
- role filter
- add user modal
- edit user modal
- role badges
- active/inactive status display

## Current Data Mode

This implementation uses client-side mock data.

The current version already supports:

- searching by employee fields
- filtering by role
- creating a user
- editing a user
- validating required fields
- preventing duplicate Telegram IDs

## Connected Data

The page already reuses store names from the shared store data layer so user assignment remains aligned with the `Stores` module.

## Next Expected Upgrade

To make the module production-ready, the next steps should add:

- persistent user create/update actions
- role-based permission checks for user management
- activation/deactivation workflows
- real Telegram connection state
- links between users and activity logs, notifications, and batch actions

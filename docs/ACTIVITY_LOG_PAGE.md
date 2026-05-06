# Activity Log Page

## Purpose

The `Activity Log` module provides a system-wide audit trail for actions performed by users and automated workflows.

It follows the approved visual references:

- `img/crm_systems-activity-log.png`
- `img/crm_systems-activity-log-action-type.png`

## Included Screen

- audit trail table
- search field
- action type filter
- action badges by event type
- description, user, store, and changes columns

## Current Data Mode

This implementation uses client-side mock data.

The current version already supports:

- searching by description, user, store, and timestamp
- filtering by action type
- showing semantic event labels
- showing inline change summaries

## Event Types Included

- escalated
- action taken
- batch updated
- notification sent
- status changed
- batch created
- product created
- store created

## Next Expected Upgrade

To make the module production-ready, the next steps should add:

- backend audit log source
- date range filter
- filter by user and store
- links from log rows to related entities
- export options for audit review

# Notifications Page

## Purpose

The `Notifications` module shows the history of Telegram and system notifications sent by `CRM_Systems`.

It follows the approved visual references:

- `img/crm_systems-notifications.png`
- `img/crm_systems-notifications-type-status-filter.png`

## Included Screen

- notification history table
- search field
- type filter
- notification type badges
- status display for delivered, sent, and failed messages
- message preview column
- transition to notification details
- notification detail page with full message body
- delivery log for diagnostics
- links to related store and batch

## Current Data Mode

This implementation uses client-side mock data.

The current version already supports:

- searching by recipient, store, product, message, and date
- filtering by notification type
- showing Telegram as the primary delivery channel
- showing delivered, sent, and failed statuses
- opening the full notification record for diagnostics

## Notification Types Included

- escalation
- overdue alert
- reminder
- status update
- expiry warning

## Next Expected Upgrade

To make the module production-ready, the next steps should add:

- backend notification history source
- status filter
- retry / delivery diagnostics
- retry action for failed notifications
- attachment / payload viewer for raw API response

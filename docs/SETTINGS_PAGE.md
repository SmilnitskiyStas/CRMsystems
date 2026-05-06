# Settings Page

## Purpose

The `Settings` module provides a central place for configuring:

- Telegram integration state
- notification behavior
- expiry warning thresholds
- role access overview
- system-level defaults and future integrations

It is designed as an operational settings screen, not a developer console.

## Included Screen

- header actions for reset and save
- Telegram integration card
- notification rules card
- expiry threshold card
- role access overview card
- system preferences card

## Current Data Mode

This implementation uses local UI state only.

The current version already supports:

- toggling Telegram and notification options
- changing basic threshold values
- changing the default language selection in the interface
- reviewing role scopes visually

## Visual Rules Reused

- `AppShell` layout
- `card-surface` content blocks
- `btn-primary` / `btn-utility` button system
- compact spacing consistent with `Analytics`, `Notifications`, and `Activity Log`

## Next Expected Upgrade

To make the module production-ready, the next steps should add:

- backend persistence for settings
- API key / bot token management
- n8n workflow mapping settings
- audit logging for settings changes
- role-based access enforcement for the settings page itself

# Messenger Onboarding Flow

## Purpose

This flow prepares the web side of the messenger-driven onboarding and intake process.

It covers:

- `/start` in Telegram
- opening a registration link
- confirming successful registration
- opening an add-product link from `/addproduct`

## Implemented Web Routes

- registration page:
  - `/uk/telegram/register`
  - `/en/telegram/register`
- add-product page:
  - `/uk/telegram/add-product`
  - `/en/telegram/add-product`

## Current Behavior

### Registration

The registration page:

- accepts messenger context from query params such as:
  - `user`
  - `chat_id`
- collects employee profile data
- shows a success state after registration
- gives a direct button into the product intake flow

### Add Product

The add-product route opens `Product Intake` with a messenger-origin banner so the user clearly understands the page was opened from the bot workflow.

## Important Scope Note

This implementation currently covers the web UX only.

The actual backend and bot integration still need:

- Telegram bot command handlers
- registration token generation
- secure user linking between Telegram and CRM user records
- one-time or expiring intake links
- API persistence for registration and product intake actions

## Expected Bot Flow

1. User sends `/start`
2. Bot replies with a registration link
3. User completes registration on the site
4. Site stores the user and Telegram linkage
5. Bot confirms successful registration
6. User sends `/addproduct`
7. Bot replies with a direct link to the intake page
8. User adds products into a batch for expiry tracking

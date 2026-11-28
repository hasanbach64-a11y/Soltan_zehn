# Soltan Zehn — starter project

This is a starter codebase for the Sultan Mind multilingual puzzle platform.

## Included
- Installable PWA shell for Android browsers (Persian, Arabic, English)
- Sample puzzle game, levels, hints, demo coins and local profile
- Express API starter with SQLite tables for users, wallet ledger and puzzle progress
- Admin/API and payment integration placeholders

## Important
This is **not yet a live commercial platform**. No real accounts, online leaderboard, payment gateway,
coin purchase, anti-cheat protections, hosting, or Play Store release are enabled. Never sell demo coins
or advertise the current build as a real-money product.

## Run locally
Requires Node.js 20+.

```bash
npm install
npm start
```
Open http://localhost:3000

The demo game runs in the browser. The server exposes a health endpoint and initializes the database.
Before production, implement secure authentication, server-authoritative game scoring, rate limits,
backups, privacy/terms pages, moderation, and payment-provider webhooks.

## Android
The PWA can be installed from a supported Android browser using its browser menu ("Install app" / "Add to Home screen").
A Play Store APK/AAB is not included. That requires Android packaging, signing keys, testing, and store setup.

## Payments
Payment integration is intentionally disabled. Iran and Iraq require separate provider, currency, settlement,
tax, and legal decisions. Never credit coins based only on a client-side success screen; only a verified
server webhook should credit a wallet transaction.

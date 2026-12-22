# SkinSwap

A modern CS2 skin trading interface starter built with React + Vite and deployable to Cloudflare Pages. The included browser trade builder is a **simulation**; it does not log into Steam, inspect a real inventory, create Steam trade offers, or move items.

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`.

## Deploy to Cloudflare Pages (GitHub)

1. Push this repository to GitHub.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and set build command to `npm run build`, output directory to `dist`.
4. Deploy. Cloudflare Pages will build on future Git pushes.
5. Pages Functions in `functions/` are deployed with the site.

The included `wrangler.toml` is for local Wrangler/D1 configuration. Replace `REPLACE_WITH_D1_DATABASE_ID` with your database ID before using D1. In Cloudflare, create a D1 database named `skinswap-db`, bind it as `DB`, and apply `migrations/0001_init.sql`.

## API starter

- `GET /api/health` — service status; explicitly reports `liveTradingEnabled: false`.
- `GET /api/items` — demo items until a D1 database is bound; then reads the `items` table.

## Live Steam integration: implementation checklist

The UI intentionally has no fake Steam login or fake trade-send button. Before enabling real trades, implement and security-review all of the following on the server:

1. Steam OpenID sign-in with strict `openid.return_to` / `realm` validation, nonce/replay protection, and server-side session cookies (`HttpOnly`, `Secure`, `SameSite`). Never ask users for Steam passwords, Steam Guard codes, or session cookies.
2. Resolve the authenticated SteamID64 server-side and verify ownership of every inventory asset using supported Steam endpoints and current platform rules. Do not trust client-submitted item IDs or prices.
3. Securely store Steam Web API credentials as Cloudflare secrets, never in source code or `VITE_*` variables. Restrict access and rotate secrets.
4. Use the official Steam trade-offer mechanisms and comply with Steam Subscriber Agreement, Steam Web API terms, and applicable restrictions. Never automate user credentials or bypass Steam Guard.
5. Add trade confirmation, CSRF protection, rate limits, idempotency keys, audit logs, fraud/duplicate checks, and clear pending/accepted/declined states. A trade intent is not a completed trade.
6. Add a trusted price source and record price timestamp/currency; don't use client-side values for settlement or dispute resolution.
7. Review applicable laws, age restrictions, consumer disclosures, privacy obligations, and marketplace/payment rules for the regions served.

Do not turn on real trading until the backend and Steam integration have been independently tested and reviewed. This repository is a frontend/demo plus backend scaffold, not a production-ready custodial or trading service.

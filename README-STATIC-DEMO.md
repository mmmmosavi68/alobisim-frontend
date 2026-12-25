# Alobisim — Static Demo Setup

This version runs without PostgreSQL, Drizzle ORM, or a `DATABASE_URL`. Product and blog content is loaded from `src/data/store-data.json`.

## Requirements
- Node.js 20.9+ (Node.js 26 is also suitable)

## Install and run
```powershell
npm install
npm run dev
```
Open the URL printed by Next.js (normally http://localhost:3000).

## Demo behavior
- Products, brands, categories, and blog posts are static local data.
- Product and blog API routes read from the same static data.
- Demo orders are kept in server memory only and are cleared when the dev server restarts. No payment is processed.
- Contact form submissions are validated but not stored or sent.
- No `.env.local`, PostgreSQL service, or `DATABASE_URL` is required.

## Production note
This is a frontend/demo build, not a production commerce backend. Add a real backend, persistent database, authentication, payment integration, and notification delivery before accepting real orders.

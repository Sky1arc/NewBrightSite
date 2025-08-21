# OT Cognitive Deck Games — DB Integrated (Final)

This is a Next.js (Pages Router) app with Prisma (Postgres) where games pull randomized data from the database via API routes.

## Quick start
1. Copy `.env.example` → `.env` and set `DATABASE_URL`.
2. Install dependencies: `npm install`
3. Prisma:
   - `npx prisma generate`
   - `npx prisma db push`
   - `node prisma/seed.js`
4. Run dev server: `npm run dev`
5. Open http://localhost:3000

Notes:
- Replace the placeholder images in `public/assets/` with real images as desired.

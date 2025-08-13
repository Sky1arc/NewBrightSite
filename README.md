# OT Deck Game — Starter

## Quickstart
1. Copy files into a new project directory (or clone and save each file).
2. Create a Postgres database (use pgAdmin) named `ot_deck_game` and update `.env`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma client and run migrations:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
5. Seed data (optional):
   ```bash
   npm run prisma:seed
   ```
6. Run the dev server:
   ```bash
   npm run dev
   ```

Open http://localhost:3000 and you should see the deck list.

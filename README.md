# Foodsmith

**Grow. Preserve. Share.**

A practical social network for people who grow food and preserve it. Fully self-contained: no external services, no Supabase.

## Features

- Accounts & profiles (with avatar and bio)
- Posts with text, a photo, and tags
- Following feed + Explore feed
- Comments & likes
- Follow / unfollow other growers
- Browse posts by tag (e.g. `#tomatoes`, `#fermentation`)
- Calm design; mobile bottom navigation

## Tech Stack

- **App**: Next.js 15 (App Router, server actions), TypeScript, Tailwind CSS 3
- **Database**: SQLite via Prisma (a local file)
- **Auth**: bcryptjs password hashing + signed httpOnly session cookie (`jose`)
- **Uploads**: saved to the local `uploads/` directory and served by `/uploads/[name]`

## Getting Started

```bash
npm install
cp .env.example .env        # then set SESSION_SECRET (e.g. `openssl rand -base64 32`)
npx prisma migrate dev      # creates the SQLite database
npm run db:seed             # optional: demo user  demo / password123
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npx prisma migrate deploy
npm start
```

Set `DATABASE_URL`, `SESSION_SECRET`, and `COOKIE_SECURE=true` (when served over HTTPS).

**Hosting note:** SQLite and local uploads need a persistent disk. Deploy to a host with a persistent volume or a long-running server (Railway, Fly.io with a volume, a VPS, Docker), **not** to Vercel's serverless platform as-is. Back up `prisma/dev.db` and `uploads/`.

## Design

- Primary: Forest green `#1B4332`
- Accent: Terracotta `#C26A4A`
- Background: Soft cream `#f8f7f4`
- Logo: Stylized capital **F** with a leaf accent

## Project Structure

```
prisma/        # schema, migrations, seed
src/app/       # pages, server actions, uploads route
src/components # UI pieces
src/lib/       # db, auth, uploads, tags helpers
```

## Preview (no database)

`demo/index.html` is a single-file, database-free preview of the app. Open it in a browser (or serve the `demo/` folder, e.g. with GitHub Pages) to try sign up, posting with photos and tags, likes, comments, follows, tag pages and profiles. Everything is saved only in that browser's localStorage, and the "Reset demo data" button restores the sample growers. It is a prototype for looking and testing, not the production app.

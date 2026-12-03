# Handoff brief: Foodsmith

## What this is
Foodsmith ("Grow. Preserve. Share.") is a small social network for people who grow and preserve food. This folder is a working Next.js 15 app (TypeScript, Tailwind 3, Prisma 6 + SQLite, own cookie auth with bcryptjs + jose, local file uploads). It does not use Supabase.

## State
- Features built: sign up / log in, profiles with avatar, posts with text, photo and tags, following feed, explore feed, comments, likes, follow/unfollow, tag pages, mobile bottom nav.
- Verified: npm install, prisma migrate, tsc, lint and `npm run build` pass; a curl smoke test of sign-up, post, comment, like, follow and uploads passed.
- Not verified: the UI in a real browser (layout, mobile nav).

## Run it
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev        # http://localhost:3000
npm run db:seed    # optional demo user: demo / password123

## What I'd like you to do
Edit this: review it, open it in a browser, fix any visual or functional bugs, and continue building what I ask next.
Push this: commit it and push to https://github.com/creativtech3/foodsmith.git on main (the repo may already have files; do not force push, pull and merge first).

## Notes
- Brand: forest green #1B4332, terracotta #C26A4A, cream #f8f7f4, focus #40916c. logo.svg is a stylized F with leaf accent.
- SQLite and local uploads need a host with a persistent disk (Railway, Fly, a VPS), not Vercel serverless.
- Do not commit .env, prisma/dev.db or uploads/.

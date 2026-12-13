# garitonneconstruction-final

Marketing website for **Garitonne Construction** — built with Next.js 16 (App Router, Cache Components), Tailwind CSS, Neon Postgres, and Neon S3-compatible object storage.

## Features

- Project portfolio (`/projects`, `/projects/[slug]`) and services (`/services/[slug]`) powered by Neon Postgres
- Admin panel at `/admin` for editing projects, services, and per-route SEO metadata
- Image uploads to Neon object storage (S3-compatible) via the AWS SDK
- Per-page SEO metadata (titles, descriptions, keywords, Open Graph) managed from the admin panel

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.local` and fill in:

- `DATABASE_URL` — Neon Postgres connection string
- `AWS_ENDPOINT_URL_S3`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET` — Neon object storage credentials
- `ADMIN_PASSWORD` (optional) — when set, `/admin` requires this password

## Database

Schema is created automatically on first query. Seed existing content with:

```bash
npx tsx scripts/seed.ts
```

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
- [Neon Object Storage](https://neon.com/docs/storage/get-started)

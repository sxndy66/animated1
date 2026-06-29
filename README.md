# Augraduate

Augraduate is a secure Anna University student performance hub for CGPA, arrears, attendance, notes, PYQ, and AU alerts.

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript strict mode
- Tailwind CSS
- Supabase Auth + PostgreSQL + RLS
- Tesseract.js OCR
- Zod validation
- GitHub Actions CI

## Architecture

```txt
Student → Next.js PWA → Verified middleware session → Server actions
→ Zod validation + sanitization → Supabase Auth/PostgreSQL/RLS
→ CGPA, OCR, arrears, attendance, notes, AU alerts
```

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Required Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=
```

⚠️ SECURITY: Do not place `SUPABASE_SERVICE_ROLE_KEY` in frontend code or any `NEXT_PUBLIC_*` variable.

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/migrations/001_initial_schema.sql`.
4. Optional: run `supabase/seed.sql`.
5. In Authentication → URL Configuration, add:
   - Local: `http://localhost:3000/auth/callback`
   - Production: `https://your-domain.com/auth/callback`

## Local Validation

```bash
npm run typecheck
npm run lint
npm run build
npm run check
```

## Core Features

- Authenticated student dashboard
- Semester GPA and overall CGPA
- Manual marks entry
- OCR screenshot parser
- Arrear tracking
- Attendance tracking
- Notes, PYQ, lab, syllabus vault
- AU alerts listing
- Mobile-first PWA shell
- Security headers
- Verified Supabase session middleware
- RLS-protected database

## Deployment

Vercel is recommended. GitHub Pages is not recommended for this authenticated Next.js app because it uses middleware, server actions, and Supabase SSR cookies.

## License

MIT. See `LICENSE`.

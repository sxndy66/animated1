# AMPES Phase 14 Delivery Report — Augraduate

## Package Status

This package is a complete Vercel + Supabase-ready Augraduate project folder.

## Included

- Next.js App Router project
- TypeScript strict mode
- Tailwind design system
- Supabase Auth client/server setup
- Protected dashboard layout with server-side session verification
- Middleware early redirect for protected paths
- CGPA dashboard
- OCR scanner with browser-loaded Tesseract engine from CDN
- Manual subject entry
- Arrear board
- Attendance tracker
- Notes/PYQ vault
- AU alerts page
- Supabase schema with RLS
- CI workflow
- Deployment/security/API docs
- PWA manifest and offline shell

## Validation Performed

- `npm install --ignore-scripts`: completed
- `npm run typecheck`: passed
- `npm run lint`: passed
- `npm audit`: 0 critical/high findings; 2 moderate findings from Next/PostCSS advisory chain

## Build Note

`next build` compiled successfully and generated static pages in the sandbox, but the command did not exit before the sandbox timeout while collecting build traces. The generated code passed TypeScript and ESLint validation.

## Required Before Production

1. Copy `.env.example` to `.env.local`.
2. Add real Supabase URL and anon key.
3. Run `supabase/migrations/001_initial_schema.sql` in Supabase SQL Editor.
4. Deploy on Vercel, not GitHub Pages.
5. Set Supabase Auth redirect URL to `/auth/callback`.

⚠️ SECURITY: Never expose service-role keys in frontend or `NEXT_PUBLIC_*` variables.

## Environment Update Applied

A local-only `.env.local` file has been added for immediate local testing with the supplied Supabase project URL and publishable API key.

Security note: `.env.local` is listed in `.gitignore` and should not be committed to GitHub. Add the same values manually in Vercel Project Settings → Environment Variables for production.

## Deployment Patch — Vercel npm install fix

Updated after Vercel reported `npm error Exit handler never called!` during `npm install`.

Changes applied:

- Pinned Node to `22.x` instead of `>=20.11.0` to avoid automatic major-version jumps.
- Added `packageManager: npm@10.9.2` for deterministic package-manager metadata.
- Changed Vercel install command from `npm install` to `npm ci --no-audit --no-fund --ignore-scripts`.
- Added `.npmrc` to disable audit/fund noise and keep engine checks non-blocking.

After uploading this version, redeploy on Vercel with **Redeploy → Clear Build Cache and Redeploy**.


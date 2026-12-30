# Johnru Bajenting | Enjanurr — Portfolio

A strict dark-mode, single-page developer portfolio built with Next.js (App Router), React, TypeScript, and Tailwind CSS. Positioned for freelance work: booking systems, small business websites, dashboards and admin tools, and bug fixes.

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` in this folder and set the required environment variables listed below.

3. Start the local dev server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev       # Start local dev server
npm run lint      # Run ESLint (flat config)
npx tsc --noEmit  # Type-check with TypeScript
npm run build     # Production build
npm run start     # Serve the production build
```

## Environment variables (names only)

Set these in `.env.local` for local development and in Vercel Environment Variables before deploying. Never commit secret values.

- `CONTACT_EMAIL` (**required**) — Email address displayed in the Contact section and used as the recipient for contact form submissions. If unset or invalid, the build logs a warning and the page renders a clearly marked placeholder instead of a `mailto:` link.
- `RESEND_API_KEY` (**required**) — Server-only Resend API key used by `POST /api/contact`.
- `RESEND_FROM_EMAIL` (**optional**) — Custom `From` header for contact emails (for example, `Portfolio <hi@yourdomain.com>`). Defaults to `Portfolio Contact <onboarding@resend.dev>`. **Important:** Resend's `onboarding@resend.dev` sender only delivers to your own Resend account email address. To use a custom sender or deliver reliably to a different inbox, verify a domain in Resend and set `RESEND_FROM_EMAIL`.
- `NEXT_PUBLIC_SITE_URL` (**optional**) — Canonical public URL (for example, your Vercel deployment URL) used for `metadataBase` and Open Graph / social preview metadata. Defaults to `http://localhost:3000`.

## Contact form flow

The Contact form (`src/components/ContactForm.tsx`) submits a JSON `POST` request to `/api/contact` (`src/app/api/contact/route.ts`), which sends email through **Resend**:

- **Single email config**: `CONTACT_EMAIL`, `RESEND_FROM_EMAIL`, and site URL settings are read through `src/config/site.ts`.
- **Validation**: Client and server validate name (1–100 chars, CR/LF stripped for email subjects), email format (max 254 chars), and message (10–5000 chars).
- **Spam protection**: Includes a hidden honeypot field (`website`, silently returns `200` without sending when filled) and a minimum form-fill time check (`startedAt`, must be at least 2.5 seconds).
- **Rate limiting**: In-memory IP limit of 5 requests per 15 minutes with expired entry cleanup and a `Retry-After` header on `429` responses. Because this uses process memory, it resets on serverless cold starts and is scoped per running instance.
- **Misconfiguration safety**: Returns `503` if `RESEND_API_KEY` or a valid `CONTACT_EMAIL` is missing.

## Project structure

```
portfolio-dark-mode/
├── eslint.config.mjs         ESLint 9 flat config (Next.js + TypeScript)
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── tsconfig.json
├── public/                   Screenshots and resume.pdf
└── src/
    ├── app/
    │   ├── api/contact/
    │   │   └── route.ts      POST /api/contact (Resend, validation, spam & rate limits)
    │   ├── globals.css       Tailwind entry, focus-visible & reduced-motion styles
    │   ├── icon.svg          App icon
    │   ├── layout.tsx        Root layout, metadata, Open Graph & Twitter tags
    │   ├── opengraph-image.tsx Dynamic social preview image (next/og)
    │   └── page.tsx          Hero, case study, projects, how I work, about, resume, contact
    ├── components/
    │   ├── CaseStudySection.tsx  Featured Pickle Court case study
    │   ├── ContactForm.tsx       Accessible contact form with spam checks
    │   ├── Navbar.tsx            Sticky nav matching section order + Escape close
    │   └── ProjectCard.tsx       Project cards (no demo URLs; GitHub only when set)
    ├── config/
    │   └── site.ts           Single source of truth for site metadata & email env config
    └── data/
        ├── caseStudy.ts      Pickle Court case study content & TODO placeholders
        └── projects.ts       Project list with INFERRED comments for review
```

# Portfolio (Dark Mode)

A strict dark-mode, single-page developer portfolio built with Next.js (App Router), React, TypeScript, and Tailwind CSS — visually inspired by bryllim.com (numbered section labels, monospace metadata, plain-text social links).

## Getting started

1. Extract this zip and open a terminal in the project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the local dev server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

## Project structure

```
portfolio-dark-mode/
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── tsconfig.json
├── src/
│   ├── app/
│   │   ├── layout.tsx        root layout, dark theme locked in (no toggle)
│   │   ├── page.tsx          hero, projects, about, contact, footer
│   │   └── globals.css       Tailwind entry point
│   ├── components/
│   │   ├── Navbar.tsx        sticky blurred nav + mobile menu
│   │   ├── ProjectCard.tsx   project card with hover glow
│   │   └── ContactForm.tsx   dark-styled form (mailto-based, no backend)
│   └── data/
│       └── projects.json     all project content lives here
```

## Making it yours

- **Projects** — edit `src/data/projects.json`. Placeholder images come from `picsum.photos`; swap in real screenshots (any host) once you add it to `images.remotePatterns` in `next.config.js`.
- **Name / bio / stack / highlights** — in `src/app/page.tsx`: hero headline/paragraph, `STACK`, `HIGHLIGHTS`, and the About paragraph.
- **Nav name** — `Enjanurr` in `src/components/Navbar.tsx`.
- **Contact email & socials** — `CONTACT_EMAIL` and `SOCIALS` in `src/app/page.tsx`; `ContactForm.tsx` also has its own `CONTACT_EMAIL` constant to keep in sync.
- **Contact form** — currently opens the visitor's email client via a `mailto:` link (no backend, no API keys, works anywhere). If you want it to submit silently, swap the `handleSubmit` body in `ContactForm.tsx` for a POST to a service like Formspree or Resend.
- **Accent glow** — the emerald glow on card hover lives in `ProjectCard.tsx`'s `hover:shadow-[...]` class; swap the `rgba(16,185,129,...)` value for a different accent color.
- **Dark mode only, by design** — there's no theme toggle or `dark:` variant anywhere; the page is hard-set to the dark palette in `layout.tsx`.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 3
- lucide-react for icons

# Sandip Acharya — Creator Portfolio & Media Kit

A premium, dark-themed portfolio site built for sponsorships, brand collaborations,
and partnership outreach. Built with React, Tailwind CSS, and Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This outputs a static site to the `dist/` folder. Preview the production build with:

```bash
npm run preview
```

## Deploy

The `dist/` folder is a fully static site — drag-and-drop it onto any static host:

- **Vercel**: `npx vercel --prod` (or connect the GitHub repo in the Vercel dashboard)
- **Netlify**: drag the `dist/` folder into the Netlify dashboard, or connect the repo
- **GitHub Pages**: push `dist/` contents to a `gh-pages` branch

## Where to edit things

All real content (text, links, project descriptions, services, testimonials) lives in
one file so it's easy to update without touching component code:

```
src/data/content.js
```

Edit that file to:
- Change the email, social links, or tagline (`PROFILE`)
- Add/remove portfolio projects (`PORTFOLIO_ITEMS`)
- Edit services offered (`SERVICES`)
- Update "Why Brands Work With Me" points (`WHY_BRANDS`)
- Replace placeholder testimonials with real ones (`TESTIMONIALS`)

## Replacing the profile photo

Swap the file at `src/assets/sandip-profile.png` with a new image (same filename),
or update the import path in `src/components/Hero.jsx`.

## Contact form

The contact form currently opens the visitor's email client via a `mailto:` link
(no backend required). To wire it to a real backend or service like Formspree,
Resend, or a custom API route, edit `handleSubmit` in `src/components/Contact.jsx`.

## SEO

Meta tags, Open Graph data, and JSON-LD structured data are in `index.html`.
Update `og:url` and `canonical` once the site has a real domain.

## Tech stack

- React 19 + Vite
- Tailwind CSS 3
- Framer Motion (scroll reveals, hover interactions)
- lucide-react (icons)

# Irikefe M. Kesiena — Portfolio

**Live:** [irikefekesiena.vercel.app](https://irikefekesiena.vercel.app)

A statically generated portfolio for full-stack and application security work: projects, security notes, and a LeakLens CLI download.

[![Astro](https://img.shields.io/badge/Astro-7.x-BC52EE.svg?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6.svg?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Animations-Motion-E65A8C.svg?style=flat-square)](https://motion.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-c9f75a.svg?style=flat-square)](LICENSE)

---

## What is in it

- **Home (`/`)** — terminal-style hero, dock navigation, About cards, stack flashcards, work timeline, LeakLens download, and blog links.
- **Works (`/works`, `/works/<slug>`)** — filterable list and grid, with detail pages for each project.
- **Contact (`/contact`)** — email button, copy-email button, engagement types, and verified channels.
- **Resume** — a one-page PDF at [`/Kesiena-Irikefe-Resume.pdf`](public/Kesiena-Irikefe-Resume.pdf), linked from the navbar and the home page.

The site is fully static. It has no database, no API routes, and no forms. Contact uses `mailto:` and a copy-to-clipboard button.

## Stack

| Layer | Tool |
| :--- | :--- |
| Framework | Astro 7 (static build) |
| Styling | Tailwind CSS v4, light and dark themes |
| Motion | Motion (scroll reveal, hover lift, 3D card flip) |
| Icons | Astro Icon with Lucide and Simple Icons |
| Language | TypeScript (`astro/tsconfigs/strict`) |

## Security and accessibility

- `vercel.json` sets a Content Security Policy, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy`.
- External links use `rel="noopener noreferrer"`.
- Motion respects `prefers-reduced-motion`; content stays visible when JavaScript is off.
- Keyboard support for tabs, flashcards, and the dock; ARIA labels on icon-only controls.

## Project layout

```text
public/
  leaklens.js                     Bundled LeakLens CLI (download button)
  Kesiena-Irikefe-Resume.pdf      One-page resume
src/
  components/                     Navbar, dock, splash screen, theme, flashcards, skill tree
  data/works.ts                   All project entries
  layout/Layout.astro             Shared HTML shell and SEO meta tags
  pages/                          Home, works, contact, 404
  styles/global.css               Tailwind entry and theme tokens
astro.config.mjs                  Site URL and integrations
vercel.json                       Security headers
```

## Run locally

Requires Node.js 22.23.4 or higher.

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # static build in dist/
npm run preview
```

## Resume

The PDF in `public/` is built from a private source file kept outside this repo. To update it, replace `public/Kesiena-Irikefe-Resume.pdf` and keep it to one page.

## License

MIT — see [LICENSE](LICENSE).

## Author

**Irikefe M. Kesiena** — Full-Stack Developer & Application Security Engineer

- GitHub: [@0xfirewalldev](https://github.com/0xfirewalldev)
- X: [@fullstackmicah](https://x.com/fullstackmicah)
- Blog: [zero-js-blog.vercel.app](https://zero-js-blog.vercel.app)
- Email: [micahkesiena@gmail.com](mailto:micahkesiena@gmail.com)

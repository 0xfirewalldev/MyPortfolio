# Irikefe M. Kesiena — Software Engineer & AppSec Specialist

> **"Engineering Resilience & Zero-Latency Scale."**
> A statically generated portfolio showcasing full-stack application architecture and defensive vulnerability research.

[![Built with Astro](https://img.shields.io/badge/Astro-7.x-BC52EE.svg?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Animations-Motion-E65A8C.svg?style=flat-square)](https://motion.dev)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6.svg?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

---

## Architecture & Engineering Approach

This portfolio reflects the dual discipline of its creator: **Full-Stack Software Architecture** and **Offensive Security Assessment**. Every page is built with the following in mind:

- **Static-First Generation (SSG)**: Astro renders all routes to static HTML at build time. There is no server runtime.
- **Small Client Scripts**: Interactive pieces (splash screen, dock, view toggle, copy button, reveal animations) run as small `motion` and plain-TypeScript modules.
- **Accessible Motion**: Animations respect `prefers-reduced-motion`, and external links use `rel="noopener noreferrer"`.
- **Terminal & System Telemetry Aesthetic**: A developer-style UI with monospace labels and status indicators.

---

## Technology Stack

| Layer           | Technology                                 | Purpose                                                              |
| --------------- | ------------------------------------------ | -------------------------------------------------------------------- |
| **Framework**   | **Astro 7** (`^7.4.14`)                    | Static site generator with file-based routing and component islands   |
| **Styling**     | **Tailwind CSS v4** (`@tailwindcss/vite`)  | Utility classes and a custom dark-mode variant driven by a meta tag   |
| **Animations**  | **Motion** (`motion` `^14.12.0`)           | Entrance, scroll-reveal and dock magnification animations             |
| **Type Safety** | **TypeScript** (`astro/tsconfigs/strict`)  | Strict typing for component props and the works data set              |
| **Icons**       | **Astro Icon + Lucide + Simple Icons**     | Inline SVG icons compiled at build time                               |
| **Formatting**  | **Prettier + Prettier Astro & Tailwind**   | Consistent formatting and class ordering                              |

The project has no content collections, no database, no API routes and no forms. Contact is handled through `mailto:` and a copy-to-clipboard button.

---

## Page Overview

### 1. Home (`/`) — `src/pages/index.astro`

- **Hero (`src/pages/_components/Hero.astro`)**:
  - Two-column layout with a headline, short bio and two links (Contact and the blog).
  - **Terminal Box (`src/components/HeroTerminal.astro`)**: A decorative terminal panel showing three example commands. Lines fade in with `motion`.
  - **Scroll Indicator (`src/components/ScrollIndicator.astro`)**: A CSS-only animated line, disabled when reduced motion is requested.
- **Who Am I? (`src/pages/_components/WhoAmI.astro`)**:
  - Bento grid on a 6-column layout at medium screens.
  - **Bio Card**: Short introduction, three-step process strip ("Design", "Build", "Test") and social links (GitHub, Instagram, X, Bluesky, LinkedIn).
  - **Latest Activity Card**: Three tagged items (LEARNING, BUILDING, HARDENING) and a static "updated" date.
  - **System Map (`src/components/SkillTree.astro`)**: A "Build ↔ Break" tree using CSS subgrid so both branches line up. Reveal animation uses `motion` `inView`.
  - **Stats Card**: Four static numbers and a status banner.
  - **Security Arsenal Card**: Tool chips grouped into offensive security, full-stack runtime and defense standards.

### 2. Works (`/works`) — `src/pages/works/pages/Works.astro`

- Lists one client work and six independent works from `src/data/works.ts`.
- **List view** is the default; a **grid view** can be toggled with the List / Grid buttons. The buttons use `aria-pressed`.
- Each row links to a detail page at `/works/<slug>`, and also links to the live site or source.

### 3. Work Detail (`/works/<slug>`) — `src/pages/works/[slug].astro`

- Static routes are generated from `allWorks` in `src/data/works.ts`.
- Shows status, level, type, category, description, primary link, source link, three use cases, tech stack, architecture notes and previous/next project links.

### 4. Contact (`/contact`) — `src/pages/contact/pages/Contact.astro`

- A `mailto:` button and a **Copy Email** button using the Clipboard API with a 2-second "Copied to Clipboard!" state.
- Lists engagement types, response info and social channels.

### 5. 404 (`/404.html`) — `src/pages/404.astro`

- A diagnostic-style error page with links back to the home page, works and contact.

### Shared Components

- **`src/layout/Layout.astro`**: The single HTML shell. It sets the page title, description, canonical URL and Open Graph / Twitter meta tags, and renders the navbar, splash screen and dock. All pages use it through their layouts.
- **`src/pages/works/layout/WorkLayout.astro`** and **`src/pages/contact/layout/ContactLayout.astro`**: Thin wrappers around `Layout.astro` that set page titles.
- **`src/components/uiComp/Navbar.astro`**: Top bar with the site label, theme toggle and GitHub link.
- **`src/components/ThemeHead.astro` and `ThemeToggle.astro`**: A three-state theme control (Dark / Light / System) stored in `localStorage` as `color-scheme`.
- **`src/components/Dock.astro`**: A fixed bottom dock with Works, About and Contact links. On hover-capable devices, icons magnify with a cosine falloff. On home it highlights the visible section with `IntersectionObserver`.
- **`src/components/SplashScreen.astro`**: A one-time boot animation per session, skipped after the first load via `sessionStorage`.

### Works Data — `src/data/works.ts`

All project entries live in one typed file (`WorkItem`). Each entry has a slug, number, title, category, level, type, description, tech list, links, status, client flag, three use cases and architecture notes. Helper functions `isLiveSite` and `workLinkLabel` decide whether the main link is a live site or source code.

---

## Practical Details

- **Canonical URLs**: `site` is set in `astro.config.mjs`, so canonical, Open Graph and Twitter URLs point to the production domain.
- **Reverse Tabnabbing Protection**: External links use `rel="noopener noreferrer"`.
- **Reduced Motion**: CSS keyframes and `motion` scripts check `prefers-reduced-motion: reduce`.
- **Dark Mode Without Flash**: `ThemeHead.astro` sets the `color-scheme` meta tag before styles apply, and the dark variant is driven by that meta tag.
- **No License File Included**: This repository does not contain a `LICENSE` file. All rights are reserved by the author unless a license is added.

---

## Project Directory Structure

```text
myportfolio/
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   └── logo.svg
├── src/
│   ├── assets/
│   │   └── fonts/
│   │       └── Outfit-VariableFont_wght.ttf
│   ├── components/
│   │   ├── uiComp/
│   │   │   └── Navbar.astro              # Top bar: site label, theme toggle, GitHub link
│   │   ├── Dock.astro                    # Fixed bottom dock with hover magnification
│   │   ├── HeroTerminal.astro            # Decorative terminal panel
│   │   ├── ScrollIndicator.astro         # CSS scroll hint
│   │   ├── SkillTree.astro               # Build ↔ Break system map
│   │   ├── SplashScreen.astro            # One-time boot animation
│   │   ├── ThemeHead.astro               # color-scheme meta tag and early theme script
│   │   └── ThemeToggle.astro             # Dark / Light / System switch
│   ├── data/
│   │   └── works.ts                      # All works data and shared style maps
│   ├── layout/
│   │   └── Layout.astro                  # Shared HTML shell, SEO meta tags, navbar, dock
│   ├── pages/
│   │   ├── _components/
│   │   │   ├── Hero.astro                # Home hero section
│   │   │   └── WhoAmI.astro              # Home bento grid
│   │   ├── contact/
│   │   │   ├── index.astro               # /contact entry
│   │   │   ├── layout/
│   │   │   │   └── ContactLayout.astro   # Contact wrapper over Layout.astro
│   │   │   └── pages/
│   │   │       └── Contact.astro         # Contact content and copy-email script
│   │   ├── works/
│   │   │   ├── index.astro               # /works entry
│   │   │   ├── [slug].astro              # /works/<slug> detail pages
│   │   │   ├── layout/
│   │   │   │   └── WorkLayout.astro      # Works wrapper over Layout.astro
│   │   │   └── pages/
│   │   │       └── Works.astro           # Works list/grid view and toggle script
│   │   ├── 404.astro                     # Error page
│   │   └── index.astro                   # Home page
│   └── styles/
│       └── global.css                    # Tailwind v4 entry, dark variant, font and base colors
├── astro.config.mjs                      # Astro config: site URL, Tailwind Vite plugin, astro-icon
├── package.json                          # Scripts and dependencies
├── package-lock.json                     # Locked dependency versions
├── tsconfig.json                         # Extends astro/tsconfigs/strict
└── README.md                             # This file
```

---

## Getting Started

### Prerequisites

- **Node.js**: `v22.23.4` or higher (see `engines` in `package.json`)
- **Package Manager**: `npm`

### Installation

```bash
# Clone repository
git clone https://github.com/0xfirewalldev/myportfolio.git
cd myportfolio

# Install exact dependency versions from the lockfile
npm ci
```

### Local Development

```bash
# Start Astro development server
npm run dev

# Start development server in background mode (per workspace rules)
npx astro dev --background
```

The server starts at `http://localhost:4321` (or `4322` if the port is busy).

### Production Build & Preview

```bash
# Generate the static site into dist/
npm run build

# Preview the production build locally
npm run preview
```

Note: `npm run build` only builds the site. There is no separate type-check script, because `@astrojs/check` is not installed. Type errors inside `.astro` files are not reported by `astro build`.

---

## Author

**Irikefe M. Kesiena**
_Full-Stack Software Engineer & Cybersecurity Specialist_

- **GitHub**: [@0xfirewalldev](https://github.com/0xfirewalldev)
- **Twitter / X**: [@DevTech_Coder23](https://twitter.com/DevTech_Coder23)
- **Blog**: [zero-js-blog.vercel.app](https://zero-js-blog.vercel.app)
- **Email**: [micahkesiena@gmail.com](mailto:micahkesiena@gmail.com)

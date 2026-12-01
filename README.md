<div align="center">
  <img src="https://manishx.in/og/og-image.png" alt="Manish Kumar Portfolio" width="600" />
  <h1>Manixh02 Portfolio v3</h1>
  <p>
    <strong>Personal portfolio website built with React, TypeScript, and Vite</strong>
  </p>
  <p>
    <a href="https://manishx.in/">Live Demo</a> ·
    <a href="https://github.com/ig-imanish/manixh02-v3">GitHub</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript" alt="TypeScript 5.8" />
    <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite" alt="Vite 7" />
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" />
  </p>
</div>

## Overview

A modern, dark-themed portfolio showcasing projects, skills, work experience, and blog posts. Built with performance, accessibility, and developer experience in mind.

### Features

- **Hero Section** — Animated profile with daily decorations, live time, QR code toggle
- **Skills Marquee** — Scrolling technology and tools showcase
- **Work Timeline** — Expandable experience cards with status indicators
- **Projects Gallery** — Featured projects with stats, badges, and tech stacks
- **Blog System** — Rich blog post rendering with custom components (code blocks, alerts, terminals, etc.)
- **GitHub Calendar** — Contribution activity visualization
- **Analytics Dashboard** — Vercel Web Analytics charts (visitors, pageviews) with 24h/7d/30d views at `/analytics`
- **Click Spark** — Canvas-based particle effect on click
- **Text Selection Toolbar** — Copy, share, and search on text selection
- **Dark Theme** — Custom scrollbar, glassmorphism, and consistent design system
- **SEO Optimized** — Open Graph, Twitter Cards, JSON-LD structured data
- **Responsive** — Fully adaptive from 350px to ultrawide

## Tech Stack

| Category      | Technologies                                                |
| ------------- | ----------------------------------------------------------- |
| **Framework** | React 19, TypeScript 5.8                                    |
| **Build**     | Vite 7                                                      |
| **Routing**   | React Router v7                                             |
| **Styling**   | CSS (co-located, no framework)                              |
| **Analytics** | Vercel Web Analytics, echarts                               |
| **Icons**     | react-icons (Font Awesome, Devicons, Simple Icons, etc.)    |
| **Fonts**     | Geist, Geist Mono, JetBrains Mono, Outfit, Poppins, Figtree |
| **Deploy**    | Vercel                                                      |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/) >= 8

### Installation

```bash
git clone https://github.com/ig-imanish/manixh02-v3.git
cd manixh02-v3
pnpm install
```

### Development

```bash
pnpm dev
```

Starts the dev server at [http://localhost:3000](http://localhost:3000).

### Build

```bash
pnpm build
```

Produces optimized output in the `dist/` directory.

### Preview

```bash
pnpm preview
```

### Lint

```bash
pnpm lint
```

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable                | Required | Description                     |
| ----------------------- | -------- | ------------------------------- |
| `VITE_DECORATION_IMAGE` | No       | Override daily decoration image |

The site works without environment variables. The optional analytics dashboard at `/analytics` needs the server-side Vercel variables shown in `.env.example`; configure them in your deployment provider, never in a `VITE_` variable or client-side code. Without them, the rest of the site remains available and the dashboard explains what is missing.

## Use This as a Template

This repository contains personal portfolio content, including profile imagery, a résumé, project descriptions, and links. The MIT license covers the repository's code; it does not automatically grant rights to reuse those personal materials or third-party assets. Replace the content and verify asset permissions before publishing a modified copy.

To run your own copy, update the site URL and social metadata in `index.html`, `public/robots.txt`, and `public/sitemap.xml`, and replace the profile, résumé, project, and blog assets and content under `public/` and `src/`.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── blogs/           # Blog post components
│   ├── calendar/        # GitHub contribution calendar
│   ├── analytics/       # Analytics dashboard + chart (echarts)
│   ├── analyticsSection/# Home page analytics teaser
│   ├── contactMe/       # Contact section
│   ├── experience/      # Work experience timeline
│   ├── footer/          # Site footer with quote, copyright, IST clock
│   ├── heroSection/     # Hero/profile section
│   ├── loading/         # Loading screen
│   ├── projects/        # Project cards and listings
│   ├── sectionTitle/    # Section title with decorations
│   ├── skillSection/    # Skills marquee
│   └── textSelection/   # Text selection toolbar
├── data/                # Static data (image paths, etc.)
├── hooks/               # Custom React hooks
├── pages/               # Route-level page components
│   ├── blogs/           # Blog pages
│   ├── analytics/       # Analytics dashboard page
│   ├── home/            # Home page
│   └── notFound/        # 404 page
├── utils/               # Utility functions
├── App.tsx              # Root component with routing
├── App.css              # Global app styles
├── index.css            # CSS variables and resets
└── main.tsx             # Application entry point
```

## Deployment

The project is pre-configured for [Vercel](https://vercel.com/):

1. Push to a GitHub repository.
2. Import the project in Vercel.
3. Set the required environment variables.
4. Deploy — `vercel.json` handles SPA routing; `/api/*` passes through to serverless functions (set `VERCEL_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_TEAM_ID` for the analytics dashboard).

## Contributing

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.

## Contact

Manish Kumar — [work.manishh02@gmail.com](mailto:work.manishh02@gmail.com) — [@Manixh02](https://x.com/Manixh02)

<div align="center">

# WEBPROG Activity 6: USERDES Portfolio in Vite, React, and Tailwind CSS

Component-based rebuild of my USERDES portfolio prototype using React 19, Vite 8, and Tailwind CSS v4 (`@tailwindcss/vite`), deployed to GitHub Pages.

[![Live site](https://img.shields.io/badge/Live_site-evanexanes.github.io-4A70A9?style=for-the-badge&logo=githubpages&logoColor=white)](https://evanexanes.github.io/webprog-activity6-userdes-react/)

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111318)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript ES2023](https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?logo=javascript&logoColor=111318)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?logo=github&logoColor=white)
![Course WEBPROG](https://img.shields.io/badge/Course-WEBPROG-2F5085)
![License MIT](https://img.shields.io/badge/License-MIT-green)

<br />

<img src="docs/screenshot.webp" alt="WEBPROG Activity 6 USERDES portfolio rebuild built with Vite, React, and Tailwind CSS" width="860" />

</div>

## What this shows

This repository is my **WEBPROG Activity 6** rebuild of the static USERDES portfolio prototype into a modular, interactive React single-page application:

- **15 reusable `.jsx` components** (`src/App.jsx` plus 14 components in [`src/components/`](src/components)) passing structured data via destructured props.
- **Dynamic `.map()` rendering with stable `key` props** across case studies, technology tags, hero facts, education history, 33 certificates, FAQ items, and testimonials.
- **Interactive `useState` & Lifting State Up features:** persistent light/dark theme toggle, saved case-study bookmark counter shared across cards, detail view, and navbar, category filter + live work search, certificate search explorer, controlled contact form with validation, FAQ accordion, testimonial carousel, mobile drawer, and JSON-LD copy trigger.
- **Automated GitHub Pages deployment** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) with `node_modules/` and `dist/` excluded through [`.gitignore`](.gitignore).

## Contents

- [About](#about)
- [Components and code structure](#components-and-code-structure)
- [What the activity asked for](#what-the-activity-asked-for)
- [Design](#design)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Deploy](#deploy)
- [License](#license)
- [Author](#author)

## About

In USERDES, the portfolio existed as multi-page static HTML and CSS. For **WEBPROG (Web Programming)** at **Asia Pacific College (BSIT IT-252)**, Activity 6 converts that prototype into a Vite + React + Tailwind CSS v4 codebase while preserving its visual language: editorial Outfit display headings, Inter body copy, warm `#EFECE3` canvas and `#4A70A9` denim accent in light mode, `#13161C` dark mode, and reusable section layouts.

## Components and code structure

Every file in [`src/`](src) is separated by view responsibility and structured data:

### Entry and styling

- [`src/main.jsx`](src/main.jsx): Mounts `<App />` inside `StrictMode`.
- [`src/App.jsx`](src/App.jsx): Holds lifted `useState` state for theme, active view (portfolio vs. case study detail), saved bookmarks, and mobile drawer.
- [`src/index.css`](src/index.css): Loads `@import "tailwindcss";`, local `@font-face` WOFF2 typography, and theme CSS custom properties.
- [`src/utils/assetUrl.js`](src/utils/assetUrl.js): Resolves `public/` asset URLs safely with Vite's `BASE_URL` for GitHub Pages subpath hosting.

### Reusable UI components (`src/components/`)

- [`src/components/Navbar.jsx`](src/components/Navbar.jsx): Floating scroll-aware pill navigation bar (`IntersectionObserver`), light/dark theme switch, saved bookmark counter pill, and mobile menu toggle.
- [`src/components/Hero.jsx`](src/components/Hero.jsx): Hero statement, CV download and section jump actions, live interactive `Copy JSON-LD` code card (`useState`), and `.map()` 4-cell fact strip.
- [`src/components/WorkSection.jsx`](src/components/WorkSection.jsx): Case study showcase with category filter pills, live search input, saved-only filter toggle, and empty-state recovery.
- [`src/components/ProjectCard.jsx`](src/components/ProjectCard.jsx): Reusable project card with destructured props, preview media, stack tags, bookmark toggle, and case-study trigger.
- [`src/components/CaseStudyView.jsx`](src/components/CaseStudyView.jsx): Dynamic case-study reader rendering project metadata, architecture diagram, and editorial sections via `.map()`.
- [`src/components/HandoverSection.jsx`](src/components/HandoverSection.jsx): Delivery and code-quality standards grid rendered from structured site data.
- [`src/components/TestimonialsCarousel.jsx`](src/components/TestimonialsCarousel.jsx): Accessible manual carousel (`useState`) over classmate testimonials with live `1 / 3` position counter.
- [`src/components/AboutSection.jsx`](src/components/AboutSection.jsx): Responsive portrait (`srcSet`), profile stats, skills ledger, APC education timeline, and expandable 33-certificate search explorer.
- [`src/components/ContactSection.jsx`](src/components/ContactSection.jsx): Two-column contact hub combining the controlled form, consent-gated Google Map toggle, and single-open FAQ accordion.
- [`src/components/ContactForm.jsx`](src/components/ContactForm.jsx): Controlled inquiry form (`useState`) with inline field validation and confirmation feedback.
- [`src/components/CtaBand.jsx`](src/components/CtaBand.jsx): Closing call-to-action band before the footer.
- [`src/components/Footer.jsx`](src/components/Footer.jsx): Site navigation links, academic attribution, and cookie settings trigger.
- [`src/components/CookieBanner.jsx`](src/components/CookieBanner.jsx): Dismissible consent notice that unlocks embedded external map content.
- [`src/components/Icons.jsx`](src/components/Icons.jsx): Reusable SVG icon primitives and `<E` brand mark.

### Structured data modules (`src/data/`)

- [`src/data/siteData.js`](src/data/siteData.js): Navigation links, hero JSON-LD snippet, 4-cell stats strip, and handover deliverables.
- [`src/data/projects.js`](src/data/projects.js): 7 portfolio case studies with summaries, tags, outcomes, architecture notes, and visual assets.
- [`src/data/testimonials.js`](src/data/testimonials.js): Peer testimonials displayed in the carousel.
- [`src/data/aboutData.js`](src/data/aboutData.js): Core skills, education history, and 33 searchable coursework/technical certificates.
- [`src/data/faqData.js`](src/data/faqData.js): Structured Q&A items for the FAQ accordion.

## What the activity asked for

| Requirement | Implementation |
| --- | --- |
| Vite + React + Tailwind setup | Bootstrapped with Vite 8, React 19, and `@tailwindcss/vite` v4 |
| Reusable components (`>= 3`) + props | 14 modular components in [`src/components/`](src/components) receiving destructured props |
| Dynamic `.map()` rendering + `key` | Projects, tags, stats, certificates, education rows, FAQs, and testimonials |
| Interactive `useState` (`>= 2`) + Lifting State Up | Lifted theme + bookmarks in [`src/App.jsx`](src/App.jsx), category filter, live search, controlled form, accordion, carousel, drawer |
| Clean Git workflow + public GitHub repo | Semantic commits, `node_modules/` and `dist/` gitignored, automated GitHub Pages deploy |

## Design

- **Light theme:** `#EFECE3` warm editorial canvas, `#F9F8F4` surface cards, `#1D2129` primary ink, `#4A70A9` denim blue accent.
- **Dark theme:** `#13161C` deep slate background, `#1A1E26` elevated cards, `#F1EFEA` light ink, `#6E95D1` accent.
- **Typography:** Self-hosted `Outfit` (display headings) and `Inter` (UI & body text) WOFF2 variable fonts.
- **Accessibility & responsiveness:** 44px+ interactive touch targets across desktop (`1440px`, `1280px`) and mobile (`375px`), semantic landmarks, keyboard-reachable controls, and zero horizontal overflow.

## Project structure

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) | Vite HTML entry shell and metadata |
| [`package.json`](package.json) | Scripts and React/Vite/Tailwind dependencies |
| [`vite.config.js`](vite.config.js) | React plugin, Tailwind CSS v4 plugin, and GitHub Pages `base` config |
| [`.oxlintrc.json`](.oxlintrc.json) | Fast Rust-backed JavaScript/JSX linter configuration |
| [`.gitignore`](.gitignore) | Excludes `node_modules/`, `dist/`, and local artifacts |
| [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | CI build (`npm ci && npm run build`) and GitHub Pages upload/deploy |
| [`docs/screenshot.webp`](docs/screenshot.webp) | Live `1280x800` hero capture shown in this README |
| [`public/`](public) | Static portfolio images, CV PDF, and responsive WebP portraits |
| [`src/`](src) | Application entry, components, structured data, fonts, and styles |
| [`LICENSE`](LICENSE) | MIT license |

## Run it locally

```bash
git clone https://github.com/evanexanes/webprog-activity6-userdes-react.git
cd webprog-activity6-userdes-react
npm install
npm run dev
```

Build and lint checks:

```bash
npm run lint
npm run build
```

## Deploy

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds `dist/` with Node.js 22 and publishes the bundle to GitHub Pages at `https://evanexanes.github.io/webprog-activity6-userdes-react/`.

## License

Released under the [MIT License](LICENSE).

## Author

**Evan Prens P. Exanes** - BSIT (IT-252), Asia Pacific College  
GitHub: [@evanexanes](https://github.com/evanexanes) | Portfolio: [evanexanes.github.io](https://evanexanes.github.io/)

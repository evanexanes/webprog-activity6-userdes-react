# USERDES Portfolio Rebuild in Vite + React + Tailwind CSS

**Course:** WEBPROG (Web Programming), Asia Pacific College (BSIT IT-252)  
**Activity:** Activity 6: Vite + React + Tailwind  
**Live Site:** https://evanexanes.github.io/webprog-activity6-userdes-react/  
**Repository:** https://github.com/evanexanes/webprog-activity6-userdes-react  

## Overview

This project transforms my static USERDES portfolio prototype into a component-based, interactive React application built with Vite and Tailwind CSS v4 (`@tailwindcss/vite`). It preserves the USERDES visual design system (`#EFECE3` canvas / `#4A70A9` denim light theme, `#13161C` dark theme, Outfit + Inter typography, `<E` mark, floating pill navigation) while replacing duplicated static HTML across 10 pages with reusable JSX components and structured data arrays.

## Tech Stack

- **Build Tool:** Vite (`npm create vite@latest`)
- **UI Framework:** React 19 (`.jsx` components)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS custom properties for light/dark themes
- **Hosting:** GitHub Pages via GitHub Actions

## Component Architecture (`src/components/`)

- `Navbar.jsx`: Floating scroll-aware header (`IntersectionObserver`), theme toggle, saved case study counter badge, and accessible mobile menu drawer (`useState`).
- `Hero.jsx`: Editorial introduction, CV download, smooth section jump, interactive JSON-LD schema copy (`useState`), and `.map()` stat strip.
- `WorkSection.jsx` & `ProjectCard.jsx`: Dynamic `.map()` rendering of 7 case studies from `src/data/projects.js`, category filtering, live search, bookmark toggling (Lifting State Up in `App.jsx`), and an explicit empty state.
- `CaseStudyView.jsx`: Reusable template rendering any selected project's facts strip, architecture diagram, and editorial sections via `.map()`.
- `TestimonialsCarousel.jsx`: Manual accessible carousel (`useState`) over classmate testimonials with live `1 / 3` counter.
- `AboutSection.jsx`: Responsive portrait (`srcSet`), stats card, skills ledger, education timeline, and expandable 33-certificate explorer with live title/issuer search (`useState`).
- `ContactSection.jsx` & `ContactForm.jsx`: Controlled contact form (`useState`) with per-field validation and confirmation state, consent-gated Google Map (`useState`), and one-at-a-time FAQ accordion (`useState`).
- `HandoverSection.jsx`, `CtaBand.jsx`, `Footer.jsx`, `CookieBanner.jsx`, `Icons.jsx`: Reusable structural and interactive UI primitives.

## React Concepts Applied

- **Props & Destructuring:** Every component receives structured props with object destructuring.
- **Dynamic Rendering:** Repeating cards, tags, stats, certificates, education rows, and FAQs render via `.map()` with stable unique `key` props.
- **`useState` & Lifting State Up:** Persistent Light/Dark theme, saved bookmarks synced between `ProjectCard`, `WorkSection`, `CaseStudyView`, and `Navbar`, category filters, live search, mobile drawer, carousel index, certificate explorer, controlled contact form, and FAQ accordion.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build and run linting:

```bash
npm run build
npm run lint
```

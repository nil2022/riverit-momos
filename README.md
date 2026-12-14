# Riverit — Momos (`momo✳`)

A Next.js App Router website for **momo — Freshly folded** ("A little fold. A lot of flavour."), featuring a full-bleed looping video hero, a scroll-driven canvas kitchen story, a steamed momo-to-plate transition, a filterable menu, and a persistent demo bag.

![momo — Freshly folded desktop preview](docs/preview.png)

## Features

- **Full-Bleed Video Hero**: Looping background video (`public/assets/hero-falling.mp4`) with `IntersectionObserver` and document-visibility pause/resume, plus `prefers-reduced-motion` support.
- **Scroll-Driven Kitchen Story**: Sticky `960×540` Canvas 2D sequence (`public/assets/frames/030.webp`–`378.webp`) driven by time-damped scroll inertia (`requestAnimationFrame`) with reversible 3-chapter caption crossfades.
- **Momo-to-Plate Handoff**: Steamed momo (`public/assets/pickup-momo.webp`) departs from the bamboo steamer at the end of the story and lands on the first menu plate (`Classic steamed`), scaling together on hover.
- **Filterable Menu & Demo Bag**: 6 Veg and Chicken momo items (`All momos`, `Veg`, `Chicken` filters) and a modal bag dialog (`<dialog>`) persisted in `localStorage` under `momo-cart`.
- **Responsive & Accessible**: Desktop and mobile (`<= 760px`) layouts, semantic landmarks, accessible controls, keyboard focus outlines, and `prefers-reduced-motion` fallbacks.

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Fonts**: `DM_Sans` and `DM_Serif_Display` via `next/font/google`
- **Styling**: Global CSS with design tokens in `app/globals.css`
- **Animation & Media**: Native Canvas 2D, `requestAnimationFrame`, `IntersectionObserver`, and HTML5 `<video>`

## Project Structure

```text
app/
  layout.tsx        # Root layout, metadata, and Google Fonts
  page.tsx          # Main page entry
  globals.css       # Design tokens, responsive layout, and reduced-motion rules
components/
  Header.tsx        # Sticky navigation and bag counter button
  Hero.tsx          # Full-background looping video hero
  BrandStrip.tsx    # Chilli-red brand ticker strip
  CinematicStory.tsx
  StoryCaptions.tsx # 3-chapter stacked caption crossfade
  FlyingMomo.tsx    # Fixed overlay for the steamer-to-plate momo flight
  MenuSection.tsx   # Category filters and 3/2-column product grid
  ProductCard.tsx   # Product card with hover zoom and Add + feedback
  BagDialog.tsx     # Modal shopping bag dialog
  ClosingSection.tsx
  Footer.tsx
  MomoExperience.tsx
hooks/
  useCinematicTimeline.ts
  useFrameSequence.ts
  useBag.ts
lib/
  animation-config.ts
  products.ts
public/assets/      # Video, poster, product images, and story frame sequence
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run start   # Start production server
npm run lint    # Run ESLint
```

# GearMind

PWA that helps musicians master their equipment through AI-generated curricula from device manuals.

## Stack

React 19, Vite 8, Tailwind CSS 4, Zustand 5, Dexie.js (IndexedDB), PDF.js, Claude API (Sonnet), vite-plugin-pwa.

## Commands

```bash
npm run dev          # Dev server at localhost:5173
npm run build        # Production build
npm run test         # Vitest
npm run test:watch   # Vitest watch mode
npm run lint         # ESLint
```

## Key Decisions

- **API key stored in browser** (IndexedDB via Settings), never in .env or bundle. User provides their own key.
- **Demo device** (Hydrasynth Deluxe) seeds on first launch with pre-generated lesson content for lessons 1-1 and 1-2.
- **Tailwind v4** with CSS-based config (`@theme` in index.css), class-based dark mode via `@custom-variant dark`.
- **DOMPurify** sanitizes all lesson HTML rendered via dangerouslySetInnerHTML.
- **Named exports** for all components, no default exports (except App.jsx).

## Code Style

- Functional components with hooks
- Tailwind utility classes inline, no CSS modules
- Zustand stores in `src/stores/`, DB ops in `src/services/db.js`
- Claude prompts in `src/prompts/`

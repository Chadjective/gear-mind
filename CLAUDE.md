# GearMind

PWA that helps musicians master their equipment through AI-generated curricula from device manuals.

## Stack

React 19, Vite 8, Tailwind CSS 4, Zustand 5, Dexie.js (IndexedDB), PDF.js, Claude API via `@anthropic-ai/sdk` (model per task in `AI_TASKS`), vite-plugin-pwa.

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
- **Demo devices** (Hydrasynth Deluxe, AstroLab 37, MPC Key 37, OP-1, FM-1, and FM-1 on SLOOP firmware) seed on launch with pre-written lessons checked against their manuals. Courses are listed in `src/services/seedDemo.js`.
- **Help chat** uses the user's own Ollama, or Claude or Google Gemini with their own key, with optional web search on those two (`src/services/assistant.js`); courses work without either.
- **Tailwind v4** with CSS-based config (`@theme` in index.css), class-based dark mode via `@custom-variant dark`.
- **DOMPurify** sanitizes all lesson HTML rendered via dangerouslySetInnerHTML.
- **Named exports** for all components, no default exports (except App.jsx).

## Code Style

- Functional components with hooks
- Tailwind utility classes inline, no CSS modules
- Zustand stores in `src/stores/`, DB ops in `src/services/db.js`
- Claude prompts in `src/prompts/`

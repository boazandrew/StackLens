# Contributing to StackLens

Thank you for contributing to **StackLens**! This guide covers our architecture, workflow, coding standards, and quality expectations.

## 1. Project Architecture

StackLens uses a feature-based frontend architecture with clear separation between UI, simulation contracts, and rendering engines:

- `src/app/` — Root application wiring (`App.tsx`, `router.tsx`, `providers.tsx`).
- `src/components/` — Shared UI primitives (`ui/`), layout (`layout/`), feedback (`feedback/`), and reusable widgets (`common/`).
- `src/features/` — Domain features (`home`, `modules`, `lessons`, `quizzes`, `progress`, `settings`).
- `src/engine/` — Renderer-agnostic simulation engine contracts, timeline, events, animation, and 2D/3D renderer adapters.
- `src/scenes/` — Modular 3D/2D concept scenes (`client-server`, `dns`, `http`, `caching`, `load-balancer`, `shared`).
- `src/content/` — Structured curriculum data (modules, lessons, quizzes, code examples).
- `src/locales/` — i18next JSON bundles (`en/common.json`, `ta/common.json`).
- `src/stores/` — Minimal shared Zustand stores.
- `src/services/` — Persistence and future backend integration boundary (`storage/`).

## 2. Local Setup

**Prerequisites:** Node.js `>= 20.0.0`, npm `>= 10.0.0`, Git.

```bash
git clone <repository-url>
cd StackLens
npm install
npm run dev
```

Copy `.env.example` to `.env` if you need to customize `VITE_BASE_PATH` or `VITE_DEFAULT_LANG`.

## 3. Coding Standards

- TypeScript strict mode is enabled; avoid `any` and handle null/undefined explicitly.
- Always import internal modules using the `@/` alias mapped to `src/`.
- Use functional React components and hooks; keep route-level pages thin.
- Never hardcode user-facing copy inside components. Use `i18next` keys in both `en` and `ta`.
- Tamil translations must use **conversational Tamil script** while keeping English technical terms intact (e.g., `"Client ஒரு request-ஐ Server-க்கு அனுப்புது."`).
- Keep simulation state completely independent of language and renderer.
- Use **GSAP** for simulation timelines/object animations and **Motion** for UI transitions.
- Lazy-load heavy 3D scenes (`@react-three/fiber`, `three`) and syntax highlighting (`shiki`).
- Respect `prefers-reduced-motion`, keyboard accessibility, and provide WebGL fallbacks.

## 4. Branch Structure & Naming

- `main` — Production-ready stable branch.
- `develop` — Integration branch for active development.
- `feature/<short-description>` — New features, scenes, or modules.
- `fix/<short-description>` — Bug fixes and hotfixes.

## 5. Pull Request Process

1. Branch off `develop` using `feature/*` or `fix/*`.
2. Keep PRs focused and small.
3. Run all local checks before opening a PR:
   ```bash
   npm run typecheck
   npm run lint
   npm run format:check
   npm run test
   npm run build
   ```
4. Fill out the PR template and wait for CI checks and review.

## 6. Asset Licensing Rules

- Only use free, properly licensed assets (prefer CC0, MIT, ISC, OFL).
- Never commit copyrighted or unverified models, textures, or icons.
- Record every added asset in `ASSET_LICENSES.md` with creator, source URL, license, and local path.

## 7. Testing Requirements

- Write unit tests (Vitest + Testing Library) for stores, hooks, utilities, and critical UI behavior.
- Add Playwright E2E specs in `e2e/` for key user flows and routes.
- All CI checks must pass before merging into `develop` or `main`.

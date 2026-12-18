# StackLens

**StackLens** is an interactive visual learning platform for full-stack software engineering concepts using 2D diagrams, 3D models, animations, and interactive simulations.

- **Languages:** English (default) & Conversational Tamil (Tamil script with English technical terminology)
- **Architecture:** Static-first React + TypeScript + Vite frontend with separated simulation/rendering layers
- **Scope:** Frontend initialization & architecture foundation (no backend, DB, or auth)

## Quick Start

```bash
npm install
npm run dev
```

## Available Scripts

| Command                | Description                                             |
| ---------------------- | ------------------------------------------------------- |
| `npm run dev`          | Start Vite development server                           |
| `npm run build`        | Type-check and build production bundle to `dist/`       |
| `npm run preview`      | Preview the production build locally                    |
| `npm run lint`         | Run ESLint across the codebase                          |
| `npm run format`       | Format files with Prettier (and Tailwind class sorting) |
| `npm run format:check` | Verify formatting without modifying files               |
| `npm run typecheck`    | Run TypeScript type checking (`tsc --noEmit`)           |
| `npm run test`         | Run unit tests once with Vitest                         |
| `npm run test:watch`   | Run Vitest in watch mode                                |
| `npm run test:e2e`     | Run Playwright end-to-end tests                         |

## Deployment

See [docs/deployment.md](./docs/deployment.md) for Vercel, Netlify, Cloudflare Pages, and GitHub Pages configuration (including base paths and SPA routing notes).

## Contributing & Licenses

- [CONTRIBUTING.md](./CONTRIBUTING.md)
- [ASSET_LICENSES.md](./ASSET_LICENSES.md)

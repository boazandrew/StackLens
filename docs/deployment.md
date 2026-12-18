# Static Deployment Guide

StackLens compiles to static assets in `dist/` and requires no backend server.

## Vercel

Configured via `vercel.json`:

- Build command: `npm run build`
- Output directory: `dist`
- SPA rewrite: all paths rewrite to `/index.html`

## Netlify

Configured via `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- SPA redirect: `/* -> /index.html (200)`

## Cloudflare Pages

Configured via `public/_redirects`:

- Build command: `npm run build`
- Build output directory: `dist`
- `public/_redirects` rewrites `/* /index.html 200` for client-side routes.

## GitHub Pages

GitHub Pages serves project sites from a subpath (for example `https://<user>.github.io/StackLens/`) and does not natively rewrite unknown SPA paths to `index.html`.

### Base Path Configuration

Set `VITE_BASE_PATH` at build time:

```bash
VITE_BASE_PATH=/StackLens/ npm run build
```

Or in PowerShell:

```powershell
$env:VITE_BASE_PATH="/StackLens/"
npm run build
```

`vite.config.ts` applies `VITE_BASE_PATH` to `base`, and `src/app/router.tsx` passes `import.meta.env.BASE_URL` to `BrowserRouter` (`basename`).

### Routing Limitations on GitHub Pages

- Direct refreshes or deep links to nested paths like `/StackLens/modules/http` return a GitHub Pages 404 unless a fallback strategy is used.
- Common free static options when deploying to GitHub Pages:
  1. Switch `BrowserRouter` to `HashRouter` for zero-config deep linking on GitHub Pages, **or**
  2. Copy `dist/index.html` to `dist/404.html` (or use a lightweight `404.html` redirect script) during the GitHub Pages workflow.
- For Vercel, Netlify, and Cloudflare Pages, native rewrite rules are already configured so `BrowserRouter` works seamlessly.

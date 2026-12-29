# time

A minimal full-screen clock web app (React + Vite), installable as an offline-capable PWA. Hosted on GitHub Pages at https://evgeniyarbatov.github.io/time/ from a public repo.

## Entry points

- `site/src/App.jsx` — root component, renders `ClockTracker`.
- `site/src/components/ClockTracker.jsx` — the clock itself.
- `site/public/sw.js` — service worker for offline support.
- `.github/workflows/deploy.yml` — tests, builds and deploys to Pages on every push to `main`.

## How to run

```
make run
```

Installs npm deps and starts the Vite dev server in `site/`, at `/time/`.

## Other Makefile targets

- `make test` — run vitest unit tests; fails if coverage drops.
- `make screenshots` — capture Playwright screenshots (needs browser deps).
- `make build` — production build into `site/dist`.

## Conventions / gotchas

- All app code lives under `site/`.
- The site is served under `/time/` (Vite `base`); keep asset, manifest and service-worker paths relative to it, never root-absolute.
- `site/public/sitemap.xml` is regenerated on every build; edit `site/scripts/generate-sitemap.js` instead.
- Pushing to `main` deploys to production.

## Design principles

- **One thing, very large:** the time, and nothing that competes with it.
- **The tick is the point.** Display changes line up with the wall-clock second.
- **Works offline** once loaded.

## Before you finish a change

- Search for functions, files, settings and dependencies the change left unused, and delete them. Don't comment code out.
- In the same commit, correct whatever the change made wrong in `README.md`, `docs/` and this file. Fix stale lines you come across.
- If the project's purpose or audience changed, rewrite the opening of `README.md` and this file, and propose a new GitHub description.
- Run the tests. The `upkeep` workflow also fails on broken doc links, documented `make` targets that don't exist, and unused Python code.

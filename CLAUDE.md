# personal-page

Template for a personal page: `data/data.json` → prerendered static site. What it is:
[README](README.md). **Filling it for a person: follow the rules imported below.** How code is written
here: [docs/conventions.md](docs/conventions.md).

@AGENT.md

## Done means the checks pass

```sh
npm ci
npm test          # vitest
npm run build     # tsc + client build + SSR build + prerender
npm run dev       # http://localhost:5173/personal-page/
docker compose up --build   # production build behind nginx, http://localhost:8080
```

Show the output of both before calling anything finished, and look at the page at 375 and
1280 px.

## Non-negotiable

1. Every behaviour change ships a test that fails when the change is reverted.
2. Data reaches components only through `virtual:page-data` (validated, privacy-cleaned).
3. Every block type is in both `src/blocks/registry.tsx` and `blocks.json`.
4. No runtime dependencies beyond React.
5. Comments say why, not what.

## Repository etiquette

A green CI run on `main` deploys to GitHub Pages, so `main` is not pushed to directly: branch,
PR, green CI. Commit subjects are a plain imperative sentence; the body carries the why.

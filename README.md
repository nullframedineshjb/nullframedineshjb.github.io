# Dinesh Kumar J B — Portfolio

Modern dark-minimal single-page portfolio with dedicated project detail views, built with **React**, **TypeScript**, **React Router**, and **Vite**, ready for static hosting on **GitHub Pages**.

## Sections & Routes

- `/` — Single-page scrolling portfolio (`#home`, `#about`, `#projects`, `#experience`, `#certificates`, `#contact`)
- `/projects/:slug/` — Individual project architecture & verified outcomes
- `*` — Custom 404 page

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

During `npm run build`, `scripts/generate-routes.mjs` creates static `index.html` entry points for each project detail route and `404.html` so direct URL visits and page refreshes work reliably on GitHub Pages.

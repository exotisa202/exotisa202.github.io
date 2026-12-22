# exotisa202.github.io

Personal academic and research website of **Afroza Parvin Disa**, hosted at [https://exotisa202.github.io](https://exotisa202.github.io).

Built with [Astro](https://astro.build) on the [as-folio](https://github.com/dadangnh/as-folio) theme.

## Local Development

```bash
yarn install
yarn dev     # http://localhost:4321
yarn build   # outputs dist/ (includes the Pagefind search index)
```

Site settings live in `src/config/site.ts`; content lives in `src/content/` and `src/data/`. Pushes to `main` automatically deploy to GitHub Pages via `.github/workflows/deploy.yml`.

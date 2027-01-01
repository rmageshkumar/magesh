# Technoread.net deployment

Technoread is a React + Vite application. The Git repository contains the source code, not the production-ready static files.

## Required production deployment

The hosting deployment must:

1. Install Node.js dependencies.
2. Run the production build.
3. Publish the contents of `dist/` to the site's document root (`public_html` on typical shared hosting).

### Build configuration

| Setting | Value |
|---|---|
| Framework | Vite + React |
| Node.js | 20.x |
| Install command | `npm ci` |
| Build command | `npm run build:prod` |
| Output directory | `dist` |
| Public/document root | `public_html` |

`npm run build` is also valid when image metadata generation is not required.

## Important

A deployment that only performs:

```text
git clone / git pull -> public_html
```

is not sufficient for this project. The browser cannot run the React source files directly.

The deployment must effectively produce:

```text
Git source
   |
   +-- npm ci
   |
   +-- npm run build:prod
   |
   +-- dist/
          |
          +-- index.html
          +-- assets/
          +-- ...
   |
   +-- public_html/
```

## Shared-hosting / Git deployment setup

If the hosting provider exposes build/deployment fields, use:

- Repository: `rmageshkumar/magesh`
- Branch: `master`
- Node.js: 20.x
- Install command: `npm ci`
- Build command: `npm run build:prod`
- Publish/output directory: `dist`
- Document root: `public_html`

Do not point the document root at the repository's `src/` directory.

## If the host only supports Git checkout

If the current Git deployment feature only copies repository files and has no Node/build hook, it cannot deploy this Vite application correctly by itself.

Use one of these approaches instead:

1. Enable the host's Node.js/build deployment feature.
2. Use a CI/CD workflow to run `npm ci && npm run build:prod`, then upload `dist/` to `public_html`.
3. Build locally/CI and deploy only the generated `dist/` contents.

The `.htaccess` in `public/` is already copied into the Vite build and provides HTTPS redirect, SPA fallback routing, compression and caching for Apache hosting.

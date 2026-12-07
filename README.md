# Avito Frontend

## Setup

Install the dependencies:

```bash
pnpm install
```

## Get started

Start the dev server at [http://127.0.0.1:3000](http://127.0.0.1:3000).

```bash
pnpm run dev
```

Run the Todo backend on `http://127.0.0.1:4000` to load and change tasks. The dev
and preview servers forward `/api/todo/...` to `/todo/...` on the backend. Set
`BACKEND_DOMAIN` in `.env.local` if the backend runs on a different origin. Set
`FRONTEND_PORT` to change the default frontend port.

Build the app for production:

```bash
pnpm run build
```

Preview the production build locally:

```bash
pnpm run preview
```

In production, the reverse proxy must forward `/api/` requests to the backend
and strip the `/api` prefix. Browser requests use relative URLs.

## Micro-frontends

Start `frontend-auth` on port 3002 and open `/auth` on the host. For local
development, Rsbuild serves `config/runtime/mf-remotes.json` at
`/mf-remotes.json`. Changes take effect on the next full page load.

In production, serve `/mf-remotes.json` from the host origin with
`Cache-Control: no-store`. Keep the registry separate from the host build and
publish each remote's complete build under `/_remotes/<name>/` before updating
its registry entry. Use a same-origin manifest URL in `entry`, such as
`/_remotes/auth/mf-manifest.json`. Set `mountPath` to an available top-level
path and `expose` to the exposed module name without `./`. The module must
export a React component that renders inside the host router.

## Code checks

Run Biome and TypeScript checks with `pnpm run check`. Use `pnpm run lint:fix`
to apply Biome fixes.

## Project structure

- `src/app` wires up routes, providers, and global styles.
- `src/pages` groups code by page. Import each page through its own `index.ts`.
- `src/shared` contains the HTTP client, route paths, configuration, and reusable UI.

## Learn more

To learn more about Rsbuild, check out the following resources:

- [Rsbuild documentation](https://rsbuild.rs) - explore Rsbuild features and APIs.
- [Rsbuild GitHub repository](https://github.com/web-infra-dev/rsbuild) - your feedback and contributions are welcome!

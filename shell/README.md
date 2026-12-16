# Shell

Host app that owns the **single main sidebar** and loads `app-one` and `app-two`
as micro-frontends via Module Federation (`@module-federation/vite`).

| App    | Port | Mounted at    |
|--------|------|---------------|
| shell  | 5170 | `/`           |
| app-one| 5173 | `/app-one/*`  |
| app-two| 5174 | `/app-two/*`  |

## Run (three terminals)

```bash
cd app-one && npm run dev
cd app-two && npm run dev
cd shell   && npm run dev     # open http://localhost:5170
```

`app-one` / `app-two` still run standalone (with their own layout) on their own ports.

## How it works

- Each remote exposes `./RemoteApp` (its pages, no layout) and `./nav` (its sidebar items).
- The shell reads every remote's nav and renders it as one sidebar group per app.
- Adding another micro-frontend = add it to `remotes` in `vite.config.ts` and to
  `src/remotes/registry.ts`, plus a `.d.ts` entry in `src/remote-modules.d.ts`.
- Remote URLs for deployed builds: `VITE_APP_ONE_URL`, `VITE_APP_TWO_URL`.
- Per-app accent colours are scoped via `[data-app="..."]` in `src/index.css`.

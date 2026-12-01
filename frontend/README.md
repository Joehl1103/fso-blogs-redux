# Blog list frontend

React app for this repo. Pages, the API it calls, and environment variables are in the [root README](../README.md).

## Run

The API should already be running. See [backend/README.md](../backend/README.md).

From this directory:

```bash
npm install
```

Create `.env` here. Vite reads `.env` and `.env.local` when the dev server starts, and it exposes only names that start with `VITE_`. The names are in the root README. Restart `npm run dev` after you change one. Do not commit `.env`.

```bash
npm run dev
```

The app is at `http://localhost:5173`. Requests to `/api` are proxied to `http://localhost:3001`. That proxy is used when `VITE_API_BASE_URL` is an empty string.

## Scripts

```bash
npm run dev       # Vite dev server
npm run build     # production build
npm run preview   # serve the production build
npm run lint      # ESLint
npm test          # Vitest in watch mode
npx vitest run    # Vitest once; add a path and -t to narrow it
```

# Playwright tests

End-to-end tests for this repo. What the suite covers is in the [root README](../README.md).

## Run

The UI and the API both have to be up. Playwright opens `http://localhost:5173` and resets data with `POST http://localhost:3001/api/testing/reset`, which exists only when the API is in test mode.

In one terminal, from `frontend/`:

```bash
npm run dev
```

In another, from `backend/`:

```bash
npm run start:test:playwright
```

Then, from this directory:

```bash
npm install
npm test
```

`npm test` runs `tests/blog_app.spec.js` in Chromium. `npm run test:ui` opens the Playwright UI for that same file.

`playwright.config.js` also tries to launch the API, but its `webServer.cwd` is an absolute path outside this repo, so that launch does not start this backend. Start the API yourself with the command above.

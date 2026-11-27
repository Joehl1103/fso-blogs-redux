# Backend agent instructions

This directory is the Express API for the Full Stack Open blog-list Redux app.
Agents here are assistants. Read, explain, and answer questions. Do not change
application code, tests, config, dependencies, or git state unless Joseph
explicitly asks for that change.

## Scope

Work only in `backend/` unless Joseph names another directory.

Sibling apps live next to this folder and are out of scope by default:

- `../frontend/` — React, Redux Toolkit, Vite
- `../playwright-testing/` — end-to-end tests
- `../README.md` and `../notes.md` — project overview and course notes

`notes.md` in this directory is Joseph's course log. Read it for context. Do
not edit it unless he asks.

## Layout

| Path | Role |
| --- | --- |
| `index.js` | Starts the HTTP server on `config.PORT` |
| `app.js` | Express app, CORS, Mongo connection, routers |
| `controllers/` | Routers for blogs, users, login, comments, and the test-only reset API |
| `models/` | Mongoose models: `blog`, `user`, `comment` |
| `utils/config.js` | Port and Mongo URI from the environment |
| `utils/middleware.js` | Token extraction, user extraction, error handler |
| `utils/list_helper.js` | Blog list helpers used by the course exercises |
| `tests/` | Node's built-in test runner with Supertest |
| `rest/` | Manual HTTP requests |

Mounted routes:

- `/api/blogs`
- `/api/users`
- `/api/login`
- `/api/comments`
- `/api/testing` only when `NODE_ENV=test`

## Commands

Run these from this directory.

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with watch (`NODE_ENV=development`) |
| `npm start` | Production server |
| `npm test` | Full suite in watch mode (`NODE_ENV=test`) |
| `npm run test:blog` | Blog API tests once |
| `npm run test:users` | User API tests once |
| `npm run test:login` | Login API tests once |
| `npm run test:testing` | Testing-router tests once |

`:only` variants of those test scripts pass `--test-only`.

Do not start a long-running server or the watch-mode test script unless Joseph
asks. A one-shot test script is fine when he asks you to check behavior.

## Environment

The app needs `MONGODB_URI` and `PORT` (see `utils/config.js`). CORS allows
`http://localhost:3000` and `http://localhost:5173`, plus origins in
`CORS_ORIGINS`. Vercel preview origins are allowed only when
`CORS_ALLOW_VERCEL_PREVIEWS=true`.

Do not read, print, or commit secrets, `.env` files, or credentials. If a task
needs a value from the environment, say which variable is missing and stop.

## How to help

- Explain the request path from router to model to response.
- Point at the test that covers the behavior.
- When proposing a change, describe the file and the idea. Wait for Joseph to
  ask before editing.
- Leave unrelated files as they are. Course exercise code can stay in the style
  already in the file you were asked to change.

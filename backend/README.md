# Blog list backend

Express API for the Full Stack Open blog-list app. It stores users, blogs, and comments in MongoDB and issues JSON Web Tokens for authenticated writes.

## What it does

- Users sign up and log in. Passwords are hashed with bcrypt. Login returns a JWT signed with `SECRET`.
- Authenticated users create and delete blogs. Listing and updating blogs does not require a token.
- Authenticated users add comments. Listing comments does not require a token.
- JSON responses expose `id` instead of MongoDB's `_id`. User documents omit `passwordHash`.
- When `NODE_ENV` is `test`, a reset route is mounted for end-to-end tests.

## Requirements

- Node.js with npm
- MongoDB. This project uses three databases on the same cluster:

| Environment | Database | How the server reaches it |
| --- | --- | --- |
| Test | `blog-list-application-test` | `TEST_MONGODB_URI` when `NODE_ENV` is `test` |
| Development | `blog-list-application` | `MONGODB_URI` when `NODE_ENV` is anything else, including `npm run dev` |
| Production | `blog-list-application-redux` | `MONGODB_URI` on the deployed server |

`utils/config.js` does not pick a database from the environment name. It uses `TEST_MONGODB_URI` only when `NODE_ENV` is `test`, and `MONGODB_URI` otherwise. `npm start` sets `NODE_ENV=production` but still reads `MONGODB_URI`, so the production deployment must set that variable to `blog-list-application-redux`. A local `.env` should point `MONGODB_URI` at `blog-list-application`.

## Setup

```bash
npm install
```

Create a `.env` file in this directory. `utils/config.js` loads it with `dotenv` when the process starts. Do not commit `.env`.

```bash
PORT=3001
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/blog-list-application
TEST_MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/blog-list-application-test
SECRET=<long-random-string>
CORS_ORIGINS=http://localhost:5173
CORS_ALLOW_VERCEL_PREVIEWS=false
TEST_USER_PASSWORD=TestPassword123!
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes, except in tests | MongoDB connection string used when `NODE_ENV` is not `test`. Locally the path is `blog-list-application`. In production the path is `blog-list-application-redux`. |
| `TEST_MONGODB_URI` | Yes for tests | MongoDB connection string for `blog-list-application-test`. Tests and `npm run start:test` wipe and rewrite data here. |
| `SECRET` | Yes | Secret used to sign and verify JWTs. Login and protected routes fail without it. |
| `PORT` | No | HTTP port. Defaults to `3001`. |
| `NODE_ENV` | No | `development`, `test`, or `production`. The npm scripts set this. It chooses the database URI and whether `/api/testing` is mounted. |
| `CORS_ORIGINS` | No | Comma-separated extra browser origins. `http://localhost:3000` and `http://localhost:5173` are always allowed. Requests with no `Origin` header are allowed. |
| `CORS_ALLOW_VERCEL_PREVIEWS` | No | Set to `true` to allow origins that end in `.vercel.app`. Any other value leaves preview origins blocked. |
| `TEST_USER_PASSWORD` | No | Password the test helpers use when creating a user. Tests fall back to a built-in password if this is unset. |

`NODE_ENV` is set by the scripts below, so you do not need it in `.env`.

## Scripts

```bash
npm run dev          # development server with file watch, port 3001 unless PORT is set
npm start            # production server, no watch
npm test             # all node:test files, NODE_ENV=test, watch mode
npm run test:blog    # blog API tests
npm run test:users   # user API tests
npm run test:login   # login API tests
npm run lint         # ESLint
```

`npm run start:test` and `npm run start:test:playwright` start the server with `NODE_ENV=test`, which connects to `TEST_MONGODB_URI` and enables `/api/testing`.

## HTTP API

Send `Content-Type: application/json`. Protected routes expect `Authorization: Bearer <token>`.

| Method | Path | Auth | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/users` | No | Body: `username`, `name`, `password`. Username at least 3 characters, includes a letter, and contains no spaces. Password at least 3 characters, with one uppercase letter, one digit, and one of `!@#$%&*`. |
| `GET` | `/api/users` | No | Users with populated `blogs`. |
| `DELETE` | `/api/users/:id` | No | Deletes the user. |
| `POST` | `/api/login` | No | Body: `username`, `password`. Returns `{ token, username, name, id }`. The token expires after one hour. |
| `GET` | `/api/blogs` | No | Blogs with populated `user`. |
| `POST` | `/api/blogs` | Yes | Body: `title`, `author`, `url`, optional `likes` (defaults to 0). Title and author are required. |
| `DELETE` | `/api/blogs/:id` | Yes | Only the user who created the blog can delete it. |
| `PUT` | `/api/blogs/:id` | No | Replaces fields from the request body. |
| `GET` | `/api/comments` | No | All comments. |
| `POST` | `/api/comments` | Yes | Body: `content`, `date`, `blogId`. |
| `DELETE` | `/api/comments/:id` | No | Deletes the comment. |
| `GET` | `/api/testing` | No | Test mode only. Confirms the testing router is mounted. |
| `POST` | `/api/testing/reset` | No | Test mode only. Deletes every user and every blog. |

## Layout

- `index.js` starts the HTTP server.
- `app.js` connects to MongoDB, configures CORS, and mounts the routers.
- `controllers/` holds the route handlers.
- `models/` holds the Mongoose schemas.
- `utils/config.js` reads the environment.
- `utils/middleware.js` extracts the bearer token, loads the current user, and handles errors.
- `tests/` holds the `node:test` API tests.
- `rest/` holds example REST Client requests.

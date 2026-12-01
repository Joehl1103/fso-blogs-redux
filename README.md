# Redux Blog List Application

Live demo: [fso-blogs-redux.vercel.app](https://fso-blogs-redux.vercel.app/)

A full-stack blog list from the [Full Stack Open](https://fullstackopen.com/) course. A signed-in user can publish blogs, like posts, and leave comments. New accounts are created through the API. The list is ordered by likes, highest first.

This file is the description of the system. Install steps and npm scripts live in the README next to each app.

## Stack

**Frontend** (`frontend/`): React 18, Redux Toolkit, React Router 7, Vite, Axios, Radix Themes. Tests use Vitest and Testing Library.

**Backend** (`backend/`): Express 5, Mongoose, JSON Web Tokens, bcrypt.

**End-to-end** (`playwright-testing/`): Playwright, Chromium.

## Repository

```
blog-list-redux/
├── backend/              # Express API
├── frontend/             # React app
├── playwright-testing/   # end-to-end tests
└── README.md             # this file
```

## How the apps connect

The UI dev server is `http://localhost:5173`. With `VITE_API_BASE_URL` set to an empty string, the browser calls `/api` on that origin and Vite forwards those requests to `http://localhost:3001`.

The API listens on `PORT`, or `3001` when `PORT` is unset. A signed-in session is the `loggedinUser` entry in `localStorage`. The UI sends that token as `Authorization: Bearer <token>`. Login tokens expire after one hour.

The API allows browser origins `http://localhost:3000`, `http://localhost:5173`, and `http://localhost:5174`, plus any origins in `CORS_ORIGINS`. Requests with no `Origin` header are allowed. Origins that end in `.vercel.app` are allowed when `CORS_ALLOW_VERCEL_PREVIEWS` is `true`. CORS is read when the API process starts.

## Pages

| Path | Who can open it |
| --- | --- |
| `/` | Redirects to `/login` when the session token is empty, and to `/home` when it is present |
| `/login` | Signed-out visitors. A signed-in visitor is sent to `/home` |
| `/home` | Signed-in visitors |
| `/blogs` | Signed-in visitors. The blog list |
| `/blogs/:id` | Signed-in visitors. One blog, its likes, and its comments |
| `/users` | Signed-in visitors. Accounts and how many blogs each has published |
| `/users/:id` | Signed-in visitors. One account |

Blog and user links are absolute (`/blogs/:id`, `/users/:id`).

## HTTP API

Send `Content-Type: application/json`. Protected routes expect `Authorization: Bearer <token>`.

Blog JSON uses `id` in place of MongoDB's `_id`.

| Method | Path | Auth | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/users` | No | Body: `username`, `name`, `password`. Creates the user. |
| `GET` | `/api/users` | No | Users with their blogs (`title`, `author`). |
| `DELETE` | `/api/users/:id` | No | Deletes the user. |
| `PUT` | `/api/users/:id` | No | Updates the user. `password` is hashed again. |
| `POST` | `/api/login` | No | Body: `username`, `password`. Returns `{ token, username, name, id }`. |
| `GET` | `/api/blogs` | No | Blogs with `user` populated (`name`, `username`). |
| `POST` | `/api/blogs` | Yes | Body: `title`, `author`, `url`, optional `likes` (defaults to 0). Title and author are required. |
| `PUT` | `/api/blogs/:id` | No | Writes the request body onto the blog. Used for likes. |
| `DELETE` | `/api/blogs/:id` | Yes | Only the user who created the blog can delete it. |
| `GET` | `/api/comments` | No | All comments. Each includes the comment's user and blog. |
| `POST` | `/api/comments` | Yes | Body: `content`, `date`, `blogId`. |
| `DELETE` | `/api/comments/:id` | No | Deletes the comment. |
| `GET` | `/api/testing` | No | Test mode only. Confirms the testing router is mounted. |
| `POST` | `/api/testing/reset` | No | Test mode only. Deletes every user and every blog. |

`/api/testing` is mounted only when `NODE_ENV` is `test`.

Username: at least 3 characters, includes a letter, and contains no spaces.

Password: at least 3 characters, with one uppercase letter, one digit, and one of `!@#$%&*`.

## Data

`backend/utils/config.js` reads `TEST_MONGODB_URI` when `NODE_ENV` is `test`, and `MONGODB_URI` otherwise. It does not choose a database from the environment name. `npm start` sets `NODE_ENV=production` and still uses `MONGODB_URI`.

| Use | Database | Variable |
| --- | --- | --- |
| Local development (`npm run dev`) | `blog-list-application` | `MONGODB_URI` |
| Tests and `npm run start:test` | `blog-list-application-test` | `TEST_MONGODB_URI` |
| Deployed production | `blog-list-application-redux` | `MONGODB_URI` on that server |

The test database is wiped by `/api/testing/reset` and by the API tests. Point `TEST_MONGODB_URI` at `blog-list-application-test` only.

## Environment

Save the backend block as `backend/.env`. Save the frontend block as `frontend/.env`. Do not commit either file.

### Backend

`utils/config.js` loads this file with dotenv from the process working directory. Run the npm scripts from `backend/` so that directory is the one that is read.

```
PORT=3001
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/blog-list-application
TEST_MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/blog-list-application-test
SECRET=<long-random-string>
SALT=10
CORS_ORIGINS=
CORS_ALLOW_VERCEL_PREVIEWS=false
TEST_USER_PASSWORD=<test-user-password>
ANOTHER_PASSWORD=<second-test-user-password>
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes, except when `NODE_ENV` is `test` | MongoDB connection string for development and production. |
| `TEST_MONGODB_URI` | Yes for tests | MongoDB connection string for `blog-list-application-test`. |
| `SECRET` | Yes | Signs and verifies JWTs. Login and protected routes fail without it. |
| `SALT` | Yes for creating or updating a user | Numeric bcrypt salt rounds. |
| `PORT` | No | HTTP port. Defaults to `3001`. |
| `NODE_ENV` | No | `development`, `test`, or `production`. The npm scripts set this. It selects the database URI and whether `/api/testing` is mounted. |
| `CORS_ORIGINS` | No | Comma-separated extra browser origins. |
| `CORS_ALLOW_VERCEL_PREVIEWS` | No | `true` allows origins that end in `.vercel.app`. |
| `TEST_USER_PASSWORD` | No | Password the API test helpers use when creating a user. Tests fall back to a built-in password when this is unset. |
| `ANOTHER_PASSWORD` | No | Password for the second user in the user API tests. |

The checked-in `.env.example` at the repo root is a short starter. The block above is the full set the server and the API tests read.

### Frontend

Vite reads `frontend/.env` and `frontend/.env.local` when the dev server starts. Only names that start with `VITE_` are exposed to the app. Restart `npm run dev` after a change.

```
VITE_API_BASE_URL=
VITE_DC_DEV_ACCESS_PW=<demo-unlock-password>
VITE_DC_DEV_UN=<demo-username>
VITE_DC_DEV_PW=<demo-password>
```

| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | Prefix for every API request. An empty string uses the Vite `/api` proxy. If the variable is missing, the request URL is `undefined/api/...`. An absolute URL such as `http://localhost:3001` calls the API directly. |
| `VITE_DC_DEV_ACCESS_PW` | Password that unlocks the demo credentials on the login page. |
| `VITE_DC_DEV_UN` | Username shown after that unlock. |
| `VITE_DC_DEV_PW` | Password shown after that unlock. It is separate from `VITE_DC_DEV_ACCESS_PW`. |

## Tests

Three suites cover the app. Commands are in each directory's README.

- **API** (`backend/`): Node's built-in test runner and Supertest, with `NODE_ENV=test`. Covers blogs, users, login, and the testing router.
- **UI** (`frontend/`): Vitest and Testing Library mount the real app and mock the service modules. `npm test` is watch mode. `npx vitest run` is one pass.
- **End to end** (`playwright-testing/`): Playwright drives the UI at `http://localhost:5173` against the API on port `3001` in test mode. `npm test` runs `tests/blog_app.spec.js` in Chromium.

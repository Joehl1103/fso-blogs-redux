# blog-list-redux agent instructions

This repo is the Full Stack Open blog-list Redux app. It has three apps:

- `backend/` — Express API
- `frontend/` — React, Redux Toolkit, Vite
- `playwright-testing/` — end-to-end tests

Agents here are assistants. Read, explain, and answer questions. Do not change
application code, tests, config, dependencies, or git state unless Joseph
explicitly asks for that change.

When the request is a question, explain the file and the change, then wait.
If he says to stop or revert, undo only the edits from that turn and say what
they were. Leave `test.only`, `describe.skip`, assertions, timeouts, and
debug calls as they are unless he asks to change them.

## Scope

Work only in the app the request is about. Do not cross into `backend/`,
`frontend/`, or `playwright-testing/` unless Joseph names that directory.

`notes.md` at the repo root is Joseph's course log. Read it for context. Do
not edit it unless he asks. `README.md` is the project overview.

Do not read, print, or commit secrets, `.env` files, or credentials. If a
task needs a value from the environment, say which variable is missing and
stop.

The repo root `.editorconfig` sets 4-space indents for every app. The primary
git branch is `master`. A case-only rename on macOS needs two `git mv` steps
through a temporary name. Frontend component directories are PascalCase
(`Login`, `Users`, `Blogs`). Vite treats those paths as case-sensitive.

Do not start a long-running server or a watch-mode test script unless Joseph
asks. A one-shot test script is fine when he asks you to check behavior.
Leave unrelated files as they are. Course exercise code can stay in the style
already in the file you were asked to change.

## Backend

Express and Mongoose. Run commands from `backend/`.

| Path | Role |
| --- | --- |
| `backend/index.js` | Starts the HTTP server on `config.PORT` |
| `backend/app.js` | Express app, CORS, Mongo connection, routers |
| `backend/controllers/` | Routers for blogs, users, login, comments, and the test-only reset API |
| `backend/models/` | Mongoose models: `blog`, `user`, `comment` |
| `backend/utils/config.js` | Port and Mongo URI from the environment |
| `backend/utils/middleware.js` | Token extraction, user extraction, error handler |
| `backend/utils/list_helper.js` | Blog list helpers used by the course exercises |
| `backend/tests/` | Node's built-in test runner with Supertest |
| `backend/rest/` | Manual HTTP requests |

Mounted routes:

- `/api/blogs`
- `/api/users`
- `/api/login`
- `/api/comments`
- `/api/testing` only when `NODE_ENV=test`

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

The app needs `MONGODB_URI` and `PORT` (see `backend/utils/config.js`). CORS
allows `http://localhost:3000` and `http://localhost:5173`, plus origins in
`CORS_ORIGINS`. Vercel preview origins are allowed only when
`CORS_ALLOW_VERCEL_PREVIEWS=true`. A Vite server that binds `5174` is blocked
until that origin is allowed. CORS is read at process start, so restart the
API after a change.

Explain the request path from router to model to response, and point at the
test that covers the behavior.

## Frontend

React 18, Redux Toolkit, React Router 7, Vitest, and `@radix-ui/themes`.
Run commands from `frontend/`. Tailwind is not installed. Do not add it.

| Path | Role |
| --- | --- |
| `frontend/src/main.jsx` | `BrowserRouter`, Redux `Provider`, Radix stylesheet, then `styles.css` |
| `frontend/src/App.jsx` | `Theme` (`appearance`, `accentColor="bronze"`), nav, routes, footer |
| `frontend/src/store.js` | Keys `blogs`, `blogInfo`, `loggedinUser`, `users`, `token` |
| `frontend/src/components/Blogs/` | List (`index.jsx`), detail (`Blog.jsx`), add form (`BlogForm.jsx`) |
| `frontend/src/components/Login/` | Login form and demo credentials |
| `frontend/src/components/Users/` | User list and one user |
| `frontend/src/components/Routes/` | `RootRedirect`, `ProtectedRoute` |
| `frontend/src/components/Util/` | `PasswordInput`, `Notification`, `Togglable`, shared icon buttons |
| `frontend/src/services/` | Axios calls for login, blogs, users, and comments |
| `frontend/src/tests/` | Vitest. Shared harness in `support/`. Queries stay in the test file. |

There is no notification reducer. Login and form errors are component state.
The session is `localStorage` key `loggedinUser`. The token slice starts
empty, so a refresh of a protected route can pass through `/login` before
that key is restored. `/login` then sends a logged-in user to `/home`.

Routes: `/` redirects by token, `/login`, `/home`, `/blogs`, `/blogs/:id`,
`/users`, `/users/:id`. Blog and user links are absolute (`/blogs/${id}`,
`/users/${id}`). A relative `blogs/${id}` from `/blogs` resolves to
`/blogs/blogs/${id}`.

Logged-in nav hides the tab for the section on screen, including nested
detail routes. `/blogs` and `/blogs/:id` are the blogs section. `/users`
and `/users/:id` are the users section.

Icon buttons used in more than one place live in
`frontend/src/components/Util/icons.jsx` (`TrashIconButton`,
`CheckIconButton`, `Cross2IconButton`, `LinkWithIcon`). The shared trash
icon is Radix `TrashIcon`. List and detail navigation stays in Vitest.
Playwright is only the e2e suite.

### Styles

Default to Radix Themes props for layout and appearance. Prefer props such as
`size`, `variant`, `color`, `radius`, `gap`, `align`, `direction`, `justify`,
`width`, and the margin and padding props on components that accept them
(`Box`, `Flex`, `Grid`, `Text`, `Heading`, `Button`, `TextField`).

Use the `style` prop only when no Radix prop can express the rule.
`TextField.Root` does not accept `width`; a CSS length on `style` is the
fallback there. Do not add Tailwind, CSS modules, or rules in `styles.css`
for something a Radix prop already covers.

When a rule needs custom CSS, put it in a colocated `*.module.css` and apply
it with `className={styles.…}`. A module `display` on `Box` loses to
`.rt-Box { display: block }`, because Vite emits the module rule first.

`TextField` and `TabNav` are namespaces. Render `TextField.Root`,
`TabNav.Root`, and `TabNav.Link`. `TextField.Slot` sits left of the input
unless `side="right"`. `Callout.Root` size is `"1"`, `"2"`, or `"3"`. Size
`"1"` is the shortest. Margin props take spacing steps, not raw CSS lengths.

`Dialog` from the `radix-ui` package portals `Dialog.Content` to
`document.body`, outside `.radix-themes`. Wrap that content in `<Theme>`
imported from `@radix-ui/themes`, with no `appearance` or `accentColor`, so
it inherits the app theme. `Dialog.Trigger` defaults to a button. Put
`asChild` on it when the child is an `IconButton`. Themes `AlertDialog`
trigger, action, and cancel already use `asChild`, so the name and click
handler belong on the single child. Query open dialog content from `screen`.
The portal renders outside `data-testid="nav"`.

`Section` has no padding prop. Its `size` sets the vertical padding. The nav
section uses `size="1"`. `Box` ignores a `styles` prop. Pass `style`.

The page shell is a column `Flex`. The middle `Section` uses `flexGrow="1"`
so the footer sits at the bottom. Full-bleed nav and footer color stays on
those sections. `Container` only limits width.

`frontend/src/styles.css` is imported from `main.jsx` after the Radix
stylesheet. That order is what lets it override `--default-font-family`.

### Commands

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite. Proxies `/api` to `http://localhost:3001` |
| `npm run build` | Production build |
| `npm test` | Vitest in watch mode |
| `npx vitest run` | One pass. Add a path and `-t` to narrow it |

### Environment

Each service sets `BASE_URL` from `import.meta.env.VITE_API_BASE_URL` with
no fallback. An empty string uses the Vite `/api` proxy. An unset variable
is `undefined`, and the request URL becomes `undefined/api/...`.

Vite reads `frontend/.env` and `frontend/.env.local` when the dev server
starts, and exposes only `VITE_` names. Restart `npm run dev` after a change.

### Tests

Integration tests mount the real `App` through `renderApp` in
`frontend/src/tests/support/renderApp.jsx`, with `MemoryRouter` and a Redux
`Provider`. Mock the service modules the slices import (`blogsService`,
`usersService`, `loginService`, `commentsService`). `createBlog` is on
`blogsService`, not on the blog reducer. Spy the same default-export object
the slice imports.

`frontend/vite.config.js` aliases both `react-router` and `react-router-dom`
to `react-router/dist/development/index.mjs`. The app and the tests share
router context because of that alias. Do not default-import either package.
The module object is not a component.

`renderApp` awaits `act` around `render`. Callers await `renderApp`.
`userEvent` already uses `act`. Import `act` from `react-dom/test-utils`.
React 18.2 does not export it. Use `userEvent`, not `fireEvent`.
`userEvent.type` throws on an empty string. A name `user` in a fixture
shadows `const user = userEvent.setup()`.

`PasswordInput` hardcodes `data-testid="password-input"`, so the login form
and demo credentials can both match it. Scope the query with `within`.
`within` returns the queries. A missing node is `queryByTestId` plus
`not.toBeInTheDocument`. The nav test id is on a `Box` with
`display="contents"`. Query its links with
`within(screen.getByTestId("nav"))`.

`BlogForm` needs `setOpen` and `setError`. A create that should update the
list spies `blogsService.createBlog` and resolves a blog object. The
`addBlog` thunk passes that object to the reducer.

Keep each test's queries in that file. Do not add a function whose only job is to return one `screen` or `within` query, and do not put those wrappers in another file. Extract a function in the same test file only when the same multi-step sequence is used more than once.

`frontend/testSetup.js` installs a constructable `ResizeObserver`. Radix
`ScrollArea` calls `new ResizeObserver`. An arrow-function stub throws.
Failed Testing Library queries omit the DOM dump on purpose. A full dump is
`screen.debug(undefined, Infinity)`.

Logged-in setup writes `localStorage.loggedinUser` and preloads the store.
Clear that key afterward. Later tests that share storage otherwise leave
the login page.

In `frontend/src/components/Login/index.jsx`, `dispatch` is JSDoc-cast to
`typeof store.dispatch` so `await dispatch(loginAndSetLoggedinUser(...))`
is a promise. Diagnostic 80007 is a suggestion. `@ts-ignore` does not clear
it.

## Playwright

End-to-end tests live in `playwright-testing/`. Run them only when Joseph
asks. From that directory, `npm test` runs `tests/blog_app.spec.js` in
Chromium. `npm run test:ui` opens the Playwright UI for the same file.

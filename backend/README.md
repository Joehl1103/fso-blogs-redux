# Blog list backend

Express API for this repo. The HTTP API, databases, and environment variables are in the [root README](../README.md).

## Run

From this directory:

```bash
npm install
```

Create `.env` here before starting the server. dotenv loads it from the working directory of the npm script. The variable names, and which database each URI must use, are in the root README. Do not commit `.env`.

```bash
npm run dev
```

The server listens on `PORT`, or `3001` when `PORT` is unset.

## Scripts

```bash
npm run dev                     # development server, file watch, NODE_ENV=development
npm start                       # production server, NODE_ENV=production
npm run start:test              # test server with file watch, NODE_ENV=test
npm run start:test:playwright   # test server without watch, NODE_ENV=test
npm test                        # all node:test files, watch mode, NODE_ENV=test
npm run test:blog               # blog API tests, once
npm run test:users              # user API tests, once
npm run test:login              # login API tests, once
npm run test:testing            # testing-router tests, once
npm run lint                    # ESLint
```

`test:only:blog`, `test:only:users`, `test:only:login`, and `test:only:testing` are the same files with `--test-only`.

`NODE_ENV=test` selects `TEST_MONGODB_URI` and mounts `/api/testing`. The watch-all script and the test-server scripts set that. `npm run dev` sets `development`. `npm start` sets `production`.

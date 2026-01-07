# agent-poc-express-api

Simple Express.js API with a `/health` endpoint and Jest tests.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run tests:

```bash
npm test
```

3. Start server:

```bash
npm start
```

The server listens on `PORT` (default 3000).

## Endpoints

- `GET /health` — returns `{ "status": "ok" }` with status `200`.

## Notes

- Tests use `jest` + `supertest`.

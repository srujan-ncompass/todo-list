# todo-list

Todo API: NestJS, TypeScript, TypeORM, PostgreSQL. Frontend lives on `FE/dev`.

## Start

Needs Docker.

```sh
cp .env.example .env      # fill in the blanks
docker compose up --build
```

| What | Where |
|---|---|
| Swagger UI | http://localhost:3001/api/docs |
| Health | http://localhost:3001/health |
| Postgres | `127.0.0.1:55433`, db `todo`, user `todo` |

Swagger asks for `SWAGGER_USER` / `SWAGGER_PASSWORD` from `.env`.

Edits in `backend/src` hot reload. Migrations run on startup.

## Endpoints

| Route | Auth | Does |
|---|---|---|
| `POST /auth/signup` | public | mails a verify link (72 h) |
| `POST /auth/verify-email` | public | creates the account |
| `POST /auth/login` | public | returns `accessToken` |
| `POST /auth/reset-password` | bearer | old + new password, returns a new token |
| `POST /auth/forgot-password` | public | mails a reset link (10 min) |
| `POST /auth/forgot-password/confirm` | public | token + new password |
| `POST /tasks` | bearer | create a task |
| `GET /tasks` | bearer | list your tasks |

## Frontend contract

`APP_ENV` (`local` / `hosted`) picks `FRONTEND_URL_LOCAL` or `FRONTEND_URL_HOSTED`. It's also the only CORS origin.

| Mail link | Page then calls |
|---|---|
| `<frontend>/verify-email?token=…` | `POST /auth/verify-email` |
| `<frontend>/reset-password?token=…` | `POST /auth/forgot-password/confirm` |

## Layout (`backend/src`)

`controllers` `services` `modules` `entities` `enums` `interfaces` `dto` `guards` `decorators` `config` `database`

Every route needs a token unless marked `@Public()`.

## Dev

| Task | Command |
|---|---|
| Tests (db must be up) | `docker compose exec backend npm run test:e2e` |
| Lint | `docker compose exec backend npm run lint` |
| New migration | `docker compose exec backend npm run typeorm -- migration:generate src/database/migrations/Name`, then list it in `data-source.ts` |
| After changing packages | `docker compose up --build -V` |

## Commits

- Rules: `docs/commit-conventions.md`, `docs/comment-conventions.md`
- Comment check hook, once per clone:

```sh
git config core.hooksPath .githooks
npm --prefix backend ci
```

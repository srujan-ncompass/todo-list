import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

// Runs before app imports: ConfigModule validates env as soon as it loads.
// process.loadEnvFile doesn't reach Jest's copy of process.env.
if (existsSync('../.env')) {
  const file = parseEnv(readFileSync('../.env', 'utf8'));
  for (const [key, value] of Object.entries(file)) process.env[key] ??= value;
}

const url = new URL(
  process.env.DATABASE_URL ??
    `postgres://todo:${process.env.POSTGRES_PASSWORD}@127.0.0.1:${process.env.DB_PORT ?? 55433}/todo`,
);
process.env.ADMIN_DATABASE_URL = url.toString();
// Tests wipe their database, so they never touch the dev one.
url.pathname = '/todo_test';
process.env.DATABASE_URL = url.toString();

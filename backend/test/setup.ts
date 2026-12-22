import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Client } from 'pg';
import { DataSource } from 'typeorm';
import { AppModule } from '../src/app.module';
import { setupApp } from '../src/app.setup';
import { MailService } from '../src/services/mail.service';

export const mailbox = new Map<string, string>();

const fakeMail = {
  sendVerification: async (to: string, _name: string, token: string) => {
    mailbox.set(to, token);
  },
  sendPasswordReset: async (to: string, _name: string, token: string) => {
    mailbox.set(to, token);
  },
};

async function ensureTestDatabase() {
  const client = new Client({
    connectionString: process.env.ADMIN_DATABASE_URL,
  });
  await client.connect();
  const found = await client.query(
    "SELECT 1 FROM pg_database WHERE datname = 'todo_test'",
  );
  if (!found.rowCount) await client.query('CREATE DATABASE todo_test');
  await client.end();
}

export async function createApp(): Promise<INestApplication> {
  await ensureTestDatabase();
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(MailService)
    .useValue(fakeMail)
    .compile();
  const app = module.createNestApplication();
  setupApp(app);
  await app.init();
  await app
    .get(DataSource)
    .query('TRUNCATE users, pending_registrations CASCADE');
  return app;
}

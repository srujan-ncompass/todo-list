import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { createApp, mailbox } from './setup';

describe('auth', () => {
  let app: INestApplication;
  const email = 'jane@example.com';
  const user = {
    name: 'Jane',
    email,
    password: 'password-one',
    phone: '+919876543210',
  };

  const post = (path: string, body: object, token?: string) => {
    const req = request(app.getHttpServer()).post(path);
    if (token) req.set('Authorization', `Bearer ${token}`);
    return req.send(body);
  };
  const login = (password: string) => post('/auth/login', { email, password });
  const expire = (table: string) =>
    app
      .get(DataSource)
      .query(`UPDATE ${table} SET "expiresAt" = now() - interval '1 second'`);

  beforeAll(async () => {
    app = await createApp();
  });
  afterAll(() => app.close());

  it('rejects missing or bad signup fields', async () => {
    await post('/auth/signup', { email }).expect(400);
    await post('/auth/signup', { ...user, phone: 'abc' }).expect(400);
    await post('/auth/signup', { ...user, isAdmin: true }).expect(400);
  });

  it('expires the verify link after 72 h', async () => {
    await post('/auth/signup', user).expect(202);
    const [{ hours }] = await app
      .get(DataSource)
      .query(
        'SELECT round(extract(epoch FROM "expiresAt" - now()) / 3600) AS hours FROM pending_registrations',
      );
    expect(Number(hours)).toBe(72);
    await expire('pending_registrations');
    await post('/auth/verify-email', { token: mailbox.get(email) }).expect(410);
    await login(user.password).expect(401);
  });

  it('creates the account only after verification, once', async () => {
    await post('/auth/signup', user).expect(202);
    await login(user.password).expect(401);
    const token = mailbox.get(email);
    await post('/auth/verify-email', { token }).expect(201);
    await post('/auth/verify-email', { token }).expect(400);
    await post('/auth/signup', user).expect(409);
    await login('wrong-password').expect(401);
    await login(user.password).expect(200);
  });

  it('changes the password and revokes old sessions', async () => {
    const old = (await login(user.password)).body.accessToken;
    const body = { oldPassword: user.password, newPassword: 'password-two' };
    await post('/auth/reset-password', body).expect(401);
    await post(
      '/auth/reset-password',
      { ...body, oldPassword: 'nope' },
      old,
    ).expect(400);
    const res = await post('/auth/reset-password', body, old).expect(200);
    await request(app.getHttpServer())
      .get('/tasks')
      .set('Authorization', `Bearer ${old}`)
      .expect(401);
    await request(app.getHttpServer())
      .get('/tasks')
      .set('Authorization', `Bearer ${res.body.accessToken}`)
      .expect(200);
    await login(user.password).expect(401);
  });

  it('handles forgot password with a 10 min, single-use link', async () => {
    mailbox.clear();
    await post('/auth/forgot-password', { email: 'no@example.com' }).expect(
      200,
    );
    expect(mailbox.size).toBe(0);

    await post('/auth/forgot-password', { email }).expect(200);
    const [{ minutes }] = await app
      .get(DataSource)
      .query(
        'SELECT round(extract(epoch FROM "expiresAt" - now()) / 60) AS minutes FROM password_reset_tokens',
      );
    expect(Number(minutes)).toBe(10);
    await expire('password_reset_tokens');
    const newPassword = 'password-three';
    await post('/auth/forgot-password/confirm', {
      token: mailbox.get(email),
      newPassword,
    }).expect(410);

    await post('/auth/forgot-password', { email }).expect(200);
    const token = mailbox.get(email);
    await post('/auth/forgot-password/confirm', {
      token,
      newPassword,
    }).expect(200);
    await post('/auth/forgot-password/confirm', {
      token,
      newPassword,
    }).expect(400);
    await login(newPassword).expect(200);
  });
});

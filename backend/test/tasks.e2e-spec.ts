import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createApp, mailbox } from './setup';

describe('tasks', () => {
  let app: INestApplication;
  const http = () => request(app.getHttpServer());

  async function account(email: string) {
    const password = 'password-one';
    await http()
      .post('/auth/signup')
      .send({ name: 'T', email, password, phone: '9876543210' })
      .expect(202);
    await http()
      .post('/auth/verify-email')
      .send({ token: mailbox.get(email) })
      .expect(201);
    const res = await http().post('/auth/login').send({ email, password });
    return `Bearer ${res.body.accessToken}`;
  }

  beforeAll(async () => {
    app = await createApp();
  });
  afterAll(() => app.close());

  it('needs a token', async () => {
    await http().get('/tasks').expect(401);
    await http().post('/tasks').send({}).expect(401);
    await http().get('/tasks').set('Authorization', 'Bearer junk').expect(401);
  });

  it('creates tasks and lists only your own', async () => {
    const mine = await account('a@example.com');
    const theirs = await account('b@example.com');
    const task = { name: 'Docs', deadline: '2027-01-15T18:00:00Z' };

    await http()
      .post('/tasks')
      .set('Authorization', mine)
      .send({ name: 'x', deadline: 'soon' })
      .expect(400);
    const created = await http()
      .post('/tasks')
      .set('Authorization', mine)
      .send(task)
      .expect(201);
    expect(created.body).toMatchObject({
      name: 'Docs',
      description: null,
      priority: 'MEDIUM',
      status: 'TODO',
    });
    expect(created.body.createdAt).toBeDefined();

    const own = await http().get('/tasks').set('Authorization', mine);
    expect(own.body).toHaveLength(1);
    const other = await http().get('/tasks').set('Authorization', theirs);
    expect(other.body).toEqual([]);
  });

  it('serves Swagger with every route', async () => {
    const { SWAGGER_USER = '', SWAGGER_PASSWORD = '' } = process.env;
    for (const path of ['/api/docs', '/api/docs-json', '/API/DOCS-YAML']) {
      await http().get(path).expect(401);
      await http().get(path).auth(SWAGGER_USER, 'wrong-password').expect(401);
    }
    await http().get('/api/docs/swagger-ui-init.js').expect(401);
    await http()
      .get('/api/docs/')
      .auth(SWAGGER_USER, SWAGGER_PASSWORD)
      .expect(200);
    const { body } = await http()
      .get('/api/docs-json')
      .auth(SWAGGER_USER, SWAGGER_PASSWORD)
      .expect(200);
    expect(Object.keys(body.paths).sort()).toEqual([
      '/auth/forgot-password',
      '/auth/forgot-password/confirm',
      '/auth/login',
      '/auth/reset-password',
      '/auth/signup',
      '/auth/verify-email',
      '/health',
      '/tasks',
    ]);
  });
});

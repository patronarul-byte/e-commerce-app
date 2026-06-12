const request = require('supertest');
const app = require('../src/app');

const prefix = process.env.API_PREFIX || '/api/v1';

describe('Auth module (integration)', () => {
  const user = {
    name: 'Test User',
    email: 'testuser@shop.com',
    password: 'Password123',
  };

  it('registers a new user and returns tokens', async () => {
    const res = await request(app).post(`${prefix}/auth/register`).send(user);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.user.email).toBe(user.email);
    expect(res.body.data.user.password).toBeUndefined();
  });

  it('rejects duplicate registration with 409', async () => {
    const res = await request(app).post(`${prefix}/auth/register`).send(user);
    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it('rejects invalid registration payload with 400', async () => {
    const res = await request(app)
      .post(`${prefix}/auth/register`)
      .send({ name: 'x', email: 'not-an-email', password: '123' });
    expect(res.status).toBe(400);
    expect(res.body.errors.length).toBeGreaterThan(0);
  });

  it('logs in with valid credentials', async () => {
    const res = await request(app)
      .post(`${prefix}/auth/login`)
      .send({ email: user.email, password: user.password });
    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeDefined();
  });

  it('rejects login with wrong password', async () => {
    const res = await request(app)
      .post(`${prefix}/auth/login`)
      .send({ email: user.email, password: 'wrongpass' });
    expect(res.status).toBe(401);
  });

  it('returns current user from /auth/me with a valid token', async () => {
    const login = await request(app)
      .post(`${prefix}/auth/login`)
      .send({ email: user.email, password: user.password });
    const token = login.body.data.accessToken;

    const res = await request(app)
      .get(`${prefix}/auth/me`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe(user.email);
  });

  it('blocks /auth/me without a token', async () => {
    const res = await request(app).get(`${prefix}/auth/me`);
    expect(res.status).toBe(401);
  });
});

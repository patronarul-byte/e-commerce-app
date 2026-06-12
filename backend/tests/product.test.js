const request = require('supertest');
const app = require('../src/app');

const prefix = process.env.API_PREFIX || '/api/v1';

async function adminToken() {
  // Register an admin directly via model since registration defaults to customer.
  const { User } = require('../src/database/models');
  const bcrypt = require('bcryptjs');
  await User.findOrCreate({
    where: { email: 'prodadmin@shop.com' },
    defaults: {
      name: 'Prod Admin',
      email: 'prodadmin@shop.com',
      password: await bcrypt.hash('Admin@123', 10),
      role: 'admin',
    },
  });
  const res = await request(app)
    .post(`${prefix}/auth/login`)
    .send({ email: 'prodadmin@shop.com', password: 'Admin@123' });
  return res.body.data.accessToken;
}

describe('Product module (integration)', () => {
  let token;
  let createdId;

  beforeAll(async () => {
    token = await adminToken();
  });

  it('lists products (public) with pagination meta', async () => {
    const res = await request(app).get(`${prefix}/products`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.meta).toHaveProperty('totalPages');
  });

  it('forbids product creation without admin token', async () => {
    const res = await request(app)
      .post(`${prefix}/products`)
      .send({ name: 'Hacker Product', price: 10 });
    expect(res.status).toBe(401);
  });

  it('allows an admin to create a product', async () => {
    const res = await request(app)
      .post(`${prefix}/products`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Test Widget', price: 25.5, stock: 10 });
    expect(res.status).toBe(201);
    expect(res.body.data.slug).toBe('test-widget');
    createdId = res.body.data.id;
  });

  it('fetches a single product by id', async () => {
    const res = await request(app).get(`${prefix}/products/${createdId}`);
    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Test Widget');
  });

  it('returns 404 for a missing product', async () => {
    const res = await request(app).get(`${prefix}/products/999999`);
    expect(res.status).toBe(404);
  });
});

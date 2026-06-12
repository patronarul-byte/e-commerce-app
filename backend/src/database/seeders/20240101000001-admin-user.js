'use strict';
const bcrypt = require('bcryptjs');
require('dotenv').config();

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@shop.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

    await queryInterface.bulkInsert('users', [
      {
        name: 'Admin',
        email: adminEmail,
        password: await bcrypt.hash(adminPassword, 10),
        role: 'admin',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        name: 'Demo Customer',
        email: 'customer@shop.com',
        password: await bcrypt.hash('Customer@123', 10),
        role: 'customer',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('users', null, {});
  },
};

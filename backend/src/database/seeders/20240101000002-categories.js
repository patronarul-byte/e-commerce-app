'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert('categories', [
      { name: 'Electronics', slug: 'electronics', description: 'Gadgets and devices', createdAt: now, updatedAt: now },
      { name: 'Books', slug: 'books', description: 'Printed and digital books', createdAt: now, updatedAt: now },
      { name: 'Clothing', slug: 'clothing', description: 'Apparel and accessories', createdAt: now, updatedAt: now },
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('categories', null, {});
  },
};

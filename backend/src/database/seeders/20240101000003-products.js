'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const products = [
      { name: 'Wireless Headphones', slug: 'wireless-headphones', description: 'Noise-cancelling over-ear headphones', price: 129.99, stock: 50, imageUrl: 'https://picsum.photos/seed/headphones/400', isActive: true, categoryId: 1 },
      { name: 'Smart Watch', slug: 'smart-watch', description: 'Fitness tracking smart watch', price: 199.99, stock: 30, imageUrl: 'https://picsum.photos/seed/watch/400', isActive: true, categoryId: 1 },
      { name: 'Mechanical Keyboard', slug: 'mechanical-keyboard', description: 'RGB mechanical keyboard', price: 89.99, stock: 80, imageUrl: 'https://picsum.photos/seed/keyboard/400', isActive: true, categoryId: 1 },
      { name: 'The Pragmatic Programmer', slug: 'pragmatic-programmer', description: 'Classic software engineering book', price: 39.99, stock: 120, imageUrl: 'https://picsum.photos/seed/book1/400', isActive: true, categoryId: 2 },
      { name: 'Clean Code', slug: 'clean-code', description: 'A handbook of agile software craftsmanship', price: 34.99, stock: 100, imageUrl: 'https://picsum.photos/seed/book2/400', isActive: true, categoryId: 2 },
      { name: 'Cotton T-Shirt', slug: 'cotton-t-shirt', description: 'Comfortable cotton t-shirt', price: 19.99, stock: 200, imageUrl: 'https://picsum.photos/seed/shirt/400', isActive: true, categoryId: 3 },
      { name: 'Denim Jacket', slug: 'denim-jacket', description: 'Classic blue denim jacket', price: 59.99, stock: 60, imageUrl: 'https://picsum.photos/seed/jacket/400', isActive: true, categoryId: 3 },
    ].map((p) => ({ ...p, createdAt: now, updatedAt: now }));

    await queryInterface.bulkInsert('products', products);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('products', null, {});
  },
};

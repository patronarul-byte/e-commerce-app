const orderRepository = require('./order.repository');
const cartRepository = require('../cart/cart.repository');
const { sequelize } = require('../../database/models');
const ApiError = require('../../utils/ApiError');
const { getPagination, buildMeta } = require('../../utils/pagination');

class OrderService {
  /**
   * Creates an order from the user's cart inside a transaction:
   * validates stock, snapshots line items, decrements stock, clears the cart.
   */
  async checkout(userId, { shippingAddress, paymentMethod }) {
    const cart = await cartRepository.findCartWithItems(userId);
    if (!cart || !cart.items || cart.items.length === 0) {
      throw ApiError.badRequest('Cart is empty');
    }

    return sequelize.transaction(async (t) => {
      const { Product } = orderRepository.models;
      let total = 0;
      const itemsPayload = [];

      for (const item of cart.items) {
        const product = await Product.findByPk(item.productId, {
          transaction: t,
          lock: t.LOCK ? t.LOCK.UPDATE : undefined,
        });
        if (!product || !product.isActive) {
          throw ApiError.badRequest(`Product ${item.productId} unavailable`);
        }
        if (item.quantity > product.stock) {
          throw ApiError.badRequest(`Insufficient stock for ${product.name}`);
        }
        const price = Number(product.price);
        total += price * item.quantity;
        itemsPayload.push({
          productId: product.id,
          productName: product.name,
          price,
          quantity: item.quantity,
        });
        await product.update({ stock: product.stock - item.quantity }, { transaction: t });
      }

      const order = await orderRepository.create(
        {
          userId,
          status: paymentMethod === 'card' ? 'paid' : 'pending',
          totalAmount: Number(total.toFixed(2)),
          shippingAddress,
          paymentMethod,
        },
        { transaction: t }
      );

      await orderRepository.bulkCreateItems(
        itemsPayload.map((i) => ({ ...i, orderId: order.id })),
        { transaction: t }
      );

      await cartRepository.clear(cart.id);

      return orderRepository.findByIdForUser(order.id, userId);
    });
  }

  async list(userId, query, { isAdmin = false } = {}) {
    const { page, limit, offset } = getPagination(query);
    const { rows, count } = await orderRepository.findAndCountAllForUser({
      userId,
      limit,
      offset,
      isAdmin,
    });
    return { items: rows, meta: buildMeta({ count, page, limit }) };
  }

  async getById(id, userId, { isAdmin = false } = {}) {
    const order = await orderRepository.findByIdForUser(id, userId, { isAdmin });
    if (!order) throw ApiError.notFound('Order not found');
    return order;
  }

  async updateStatus(id, { status }) {
    const order = await orderRepository.findByIdForUser(id, null, { isAdmin: true });
    if (!order) throw ApiError.notFound('Order not found');
    return orderRepository.update(order, { status });
  }
}

module.exports = new OrderService();

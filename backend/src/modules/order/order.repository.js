const { Order, OrderItem, Product } = require('../../database/models');

class OrderRepository {
  create(data, options) { return Order.create(data, options); }

  bulkCreateItems(items, options) {
    return OrderItem.bulkCreate(items, options);
  }

  findByIdForUser(id, userId, { isAdmin = false } = {}) {
    const where = isAdmin ? { id } : { id, userId };
    return Order.findOne({
      where,
      include: [{ model: OrderItem, as: 'items' }],
    });
  }

  findAndCountAllForUser({ userId, limit, offset, isAdmin = false }) {
    const where = isAdmin ? {} : { userId };
    return Order.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
      include: [{ model: OrderItem, as: 'items' }],
      distinct: true,
    });
  }

  update(order, data, options) { return order.update(data, options); }

  // Exposed for transactional stock updates.
  get models() {
    return { Order, OrderItem, Product };
  }
}

module.exports = new OrderRepository();

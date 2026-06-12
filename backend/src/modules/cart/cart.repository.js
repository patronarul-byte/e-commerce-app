const { Cart, CartItem, Product } = require('../../database/models');

class CartRepository {
  async getOrCreateCart(userId) {
    const [cart] = await Cart.findOrCreate({ where: { userId }, defaults: { userId } });
    return cart;
  }

  findCartWithItems(userId) {
    return Cart.findOne({
      where: { userId },
      include: [
        {
          model: CartItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }],
        },
      ],
    });
  }

  findItem(cartId, productId) {
    return CartItem.findOne({ where: { cartId, productId } });
  }

  createItem(data) { return CartItem.create(data); }
  updateItem(item, data) { return item.update(data); }
  removeItem(item) { return item.destroy(); }
  clear(cartId) { return CartItem.destroy({ where: { cartId } }); }
}

module.exports = new CartRepository();

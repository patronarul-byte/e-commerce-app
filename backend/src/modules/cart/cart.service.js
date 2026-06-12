const cartRepository = require('./cart.repository');
const productRepository = require('../product/product.repository');
const ApiError = require('../../utils/ApiError');

function serializeCart(cart) {
  const items = (cart.items || []).map((item) => {
    const price = Number(item.product?.price ?? 0);
    return {
      id: item.id,
      productId: item.productId,
      name: item.product?.name,
      imageUrl: item.product?.imageUrl,
      price,
      quantity: item.quantity,
      subtotal: Number((price * item.quantity).toFixed(2)),
    };
  });
  const total = Number(items.reduce((sum, i) => sum + i.subtotal, 0).toFixed(2));
  return { id: cart.id, items, total, itemCount: items.length };
}

class CartService {
  async getCart(userId) {
    await cartRepository.getOrCreateCart(userId);
    const cart = await cartRepository.findCartWithItems(userId);
    return serializeCart(cart);
  }

  async addItem(userId, { productId, quantity }) {
    const product = await productRepository.findById(productId);
    if (!product || !product.isActive) throw ApiError.notFound('Product not found');

    const cart = await cartRepository.getOrCreateCart(userId);
    const existing = await cartRepository.findItem(cart.id, productId);
    const nextQty = (existing?.quantity || 0) + quantity;
    if (nextQty > product.stock) {
      throw ApiError.badRequest(`Only ${product.stock} unit(s) in stock`);
    }

    if (existing) {
      await cartRepository.updateItem(existing, { quantity: nextQty });
    } else {
      await cartRepository.createItem({ cartId: cart.id, productId, quantity });
    }
    return this.getCart(userId);
  }

  async updateItem(userId, productId, { quantity }) {
    const cart = await cartRepository.getOrCreateCart(userId);
    const item = await cartRepository.findItem(cart.id, productId);
    if (!item) throw ApiError.notFound('Item not in cart');

    const product = await productRepository.findById(productId);
    if (quantity > product.stock) {
      throw ApiError.badRequest(`Only ${product.stock} unit(s) in stock`);
    }
    await cartRepository.updateItem(item, { quantity });
    return this.getCart(userId);
  }

  async removeItem(userId, productId) {
    const cart = await cartRepository.getOrCreateCart(userId);
    const item = await cartRepository.findItem(cart.id, productId);
    if (!item) throw ApiError.notFound('Item not in cart');
    await cartRepository.removeItem(item);
    return this.getCart(userId);
  }

  async clear(userId) {
    const cart = await cartRepository.getOrCreateCart(userId);
    await cartRepository.clear(cart.id);
    return this.getCart(userId);
  }
}

module.exports = new CartService();

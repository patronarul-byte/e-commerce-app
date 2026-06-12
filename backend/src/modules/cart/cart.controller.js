const asyncHandler = require('../../utils/asyncHandler');
const { success } = require('../../utils/ApiResponse');
const service = require('./cart.service');

const getCart = asyncHandler(async (req, res) => {
  const data = await service.getCart(req.user.id);
  return success(res, { message: 'Cart', data });
});

const addItem = asyncHandler(async (req, res) => {
  const data = await service.addItem(req.user.id, req.body);
  return success(res, { statusCode: 201, message: 'Item added', data });
});

const updateItem = asyncHandler(async (req, res) => {
  const data = await service.updateItem(req.user.id, req.params.productId, req.body);
  return success(res, { message: 'Item updated', data });
});

const removeItem = asyncHandler(async (req, res) => {
  const data = await service.removeItem(req.user.id, req.params.productId);
  return success(res, { message: 'Item removed', data });
});

const clear = asyncHandler(async (req, res) => {
  const data = await service.clear(req.user.id);
  return success(res, { message: 'Cart cleared', data });
});

module.exports = { getCart, addItem, updateItem, removeItem, clear };

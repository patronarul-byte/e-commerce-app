const asyncHandler = require('../../utils/asyncHandler');
const { success } = require('../../utils/ApiResponse');
const service = require('./order.service');

const checkout = asyncHandler(async (req, res) => {
  const data = await service.checkout(req.user.id, req.body);
  return success(res, { statusCode: 201, message: 'Order placed', data });
});

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await service.list(req.user.id, req.query);
  return success(res, { message: 'Orders', data: items, meta });
});

const listAll = asyncHandler(async (req, res) => {
  const { items, meta } = await service.list(null, req.query, { isAdmin: true });
  return success(res, { message: 'All orders', data: items, meta });
});

const getOne = asyncHandler(async (req, res) => {
  const isAdmin = req.user.role === 'admin';
  const data = await service.getById(req.params.id, req.user.id, { isAdmin });
  return success(res, { message: 'Order', data });
});

const updateStatus = asyncHandler(async (req, res) => {
  const data = await service.updateStatus(req.params.id, req.body);
  return success(res, { message: 'Order status updated', data });
});

module.exports = { checkout, list, listAll, getOne, updateStatus };

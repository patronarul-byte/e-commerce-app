const asyncHandler = require('../../utils/asyncHandler');
const { success } = require('../../utils/ApiResponse');
const service = require('./product.service');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await service.list(req.query);
  return success(res, { message: 'Products', data: items, meta });
});

const getOne = asyncHandler(async (req, res) => {
  const data = await service.getById(req.params.id);
  return success(res, { message: 'Product', data });
});

const create = asyncHandler(async (req, res) => {
  const data = await service.create(req.body);
  return success(res, { statusCode: 201, message: 'Product created', data });
});

const update = asyncHandler(async (req, res) => {
  const data = await service.update(req.params.id, req.body);
  return success(res, { message: 'Product updated', data });
});

const remove = asyncHandler(async (req, res) => {
  const data = await service.remove(req.params.id);
  return success(res, { message: 'Product deleted', data });
});

module.exports = { list, getOne, create, update, remove };

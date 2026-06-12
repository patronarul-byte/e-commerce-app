const asyncHandler = require('../../utils/asyncHandler');
const { success } = require('../../utils/ApiResponse');
const service = require('./category.service');

const list = asyncHandler(async (_req, res) => {
  const data = await service.list();
  return success(res, { message: 'Categories', data });
});

const getOne = asyncHandler(async (req, res) => {
  const data = await service.getById(req.params.id);
  return success(res, { message: 'Category', data });
});

const create = asyncHandler(async (req, res) => {
  const data = await service.create(req.body);
  return success(res, { statusCode: 201, message: 'Category created', data });
});

const update = asyncHandler(async (req, res) => {
  const data = await service.update(req.params.id, req.body);
  return success(res, { message: 'Category updated', data });
});

const remove = asyncHandler(async (req, res) => {
  const data = await service.remove(req.params.id);
  return success(res, { message: 'Category deleted', data });
});

module.exports = { list, getOne, create, update, remove };

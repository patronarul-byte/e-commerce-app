const asyncHandler = require('../../utils/asyncHandler');
const { success } = require('../../utils/ApiResponse');
const userService = require('./user.service');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await userService.list(req.query);
  return success(res, { message: 'Users', data: items, meta });
});

const getProfile = asyncHandler(async (req, res) => {
  const data = await userService.getById(req.user.id);
  return success(res, { message: 'Profile', data });
});

const updateProfile = asyncHandler(async (req, res) => {
  const data = await userService.updateProfile(req.user.id, req.body);
  return success(res, { message: 'Profile updated', data });
});

module.exports = { list, getProfile, updateProfile };

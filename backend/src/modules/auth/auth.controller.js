const asyncHandler = require('../../utils/asyncHandler');
const { success } = require('../../utils/ApiResponse');
const authService = require('./auth.service');

const register = asyncHandler(async (req, res) => {
  const data = await authService.register(req.body);
  return success(res, { statusCode: 201, message: 'Registered successfully', data });
});

const login = asyncHandler(async (req, res) => {
  const data = await authService.login(req.body);
  return success(res, { message: 'Logged in successfully', data });
});

const refresh = asyncHandler(async (req, res) => {
  const data = await authService.refresh(req.body);
  return success(res, { message: 'Token refreshed', data });
});

const me = asyncHandler(async (req, res) => {
  const data = await authService.me(req.user.id);
  return success(res, { message: 'Current user', data });
});

module.exports = { register, login, refresh, me };

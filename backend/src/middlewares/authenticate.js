const ApiError = require('../utils/ApiError');
const { verifyAccessToken } = require('../utils/token');

/**
 * Authenticates a request via `Authorization: Bearer <token>`.
 * Attaches { id, role, email } to req.user.
 */
module.exports = function authenticate(req, _res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(ApiError.unauthorized('Missing or malformed Authorization header'));
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = { id: payload.sub, role: payload.role, email: payload.email };
    return next();
  } catch (err) {
    return next(ApiError.unauthorized('Invalid or expired token'));
  }
};

const ApiError = require('../utils/ApiError');

/**
 * Restricts a route to the given roles. Use after `authenticate`.
 * @param  {...string} roles
 */
module.exports = function authorize(...roles) {
  return (req, _res, next) => {
    if (!req.user) return next(ApiError.unauthorized());
    if (roles.length && !roles.includes(req.user.role)) {
      return next(ApiError.forbidden('Insufficient permissions'));
    }
    return next();
  };
};

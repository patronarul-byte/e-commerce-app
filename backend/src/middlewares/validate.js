const ApiError = require('../utils/ApiError');

/**
 * Validates req[property] against a Joi schema. Replaces the source with the
 * sanitized/cast value on success.
 * @param {import('joi').Schema} schema
 * @param {'body'|'query'|'params'} property
 */
module.exports = function validate(schema, property = 'body') {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      const details = error.details.map((d) => ({
        field: d.path.join('.'),
        message: d.message.replace(/"/g, ''),
      }));
      return next(ApiError.badRequest('Validation failed', details));
    }
    req[property] = value;
    return next();
  };
};

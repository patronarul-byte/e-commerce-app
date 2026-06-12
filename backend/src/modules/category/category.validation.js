const Joi = require('joi');

const create = Joi.object({
  name: Joi.string().trim().min(2).max(60).required(),
  description: Joi.string().allow('', null),
});

const update = Joi.object({
  name: Joi.string().trim().min(2).max(60),
  description: Joi.string().allow('', null),
});

module.exports = { create, update };

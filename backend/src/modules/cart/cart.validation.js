const Joi = require('joi');

const addItem = Joi.object({
  productId: Joi.number().integer().required(),
  quantity: Joi.number().integer().min(1).default(1),
});

const updateItem = Joi.object({
  quantity: Joi.number().integer().min(1).required(),
});

module.exports = { addItem, updateItem };

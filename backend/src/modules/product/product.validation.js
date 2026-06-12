const Joi = require('joi');

const create = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  description: Joi.string().allow('', null),
  price: Joi.number().precision(2).min(0).required(),
  stock: Joi.number().integer().min(0).default(0),
  imageUrl: Joi.string().uri().allow('', null),
  categoryId: Joi.number().integer().allow(null),
  isActive: Joi.boolean().default(true),
});

const update = Joi.object({
  name: Joi.string().trim().min(2).max(120),
  description: Joi.string().allow('', null),
  price: Joi.number().precision(2).min(0),
  stock: Joi.number().integer().min(0),
  imageUrl: Joi.string().uri().allow('', null),
  categoryId: Joi.number().integer().allow(null),
  isActive: Joi.boolean(),
});

const listQuery = Joi.object({
  page: Joi.number().integer().min(1),
  limit: Joi.number().integer().min(1).max(100),
  search: Joi.string().allow(''),
  categoryId: Joi.number().integer(),
  minPrice: Joi.number().min(0),
  maxPrice: Joi.number().min(0),
  sort: Joi.string().valid('price', '-price', 'name', '-name', 'newest').default('newest'),
});

module.exports = { create, update, listQuery };

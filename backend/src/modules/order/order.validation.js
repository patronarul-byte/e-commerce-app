const Joi = require('joi');

const checkout = Joi.object({
  shippingAddress: Joi.string().trim().min(10).max(500).required(),
  paymentMethod: Joi.string().valid('cod', 'card').default('cod'),
});

const updateStatus = Joi.object({
  status: Joi.string()
    .valid('pending', 'paid', 'shipped', 'delivered', 'cancelled')
    .required(),
});

module.exports = { checkout, updateStatus };

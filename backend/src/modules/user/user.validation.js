const Joi = require('joi');

const updateProfile = Joi.object({
  name: Joi.string().trim().min(2).max(60),
});

module.exports = { updateProfile };

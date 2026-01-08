// dto/listQuerySchema.js
const Joi = require('joi');

const listQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  q: Joi.string().trim().allow('', null).default(null),
  sort: Joi.string().valid('id', 'nama', 'harga').default('id'),
  order: Joi.string().valid('asc', 'desc').insensitive().default('asc'),
});

module.exports = { listQuerySchema };

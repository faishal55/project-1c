// dto/productSchema.js
const Joi = require('joi');

const productSchema = Joi.object({
  nama: Joi.string().min(2).max(100).required(),
  harga: Joi.number().positive().required(),
});

module.exports = { productSchema };

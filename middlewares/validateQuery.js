// middlewares/validateQuery.js
module.exports = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.query, { abortEarly: false, convert: true });
  if (error) {
    return res.status(400).json({
      error: 'Validasi query gagal',
      details: error.details.map(d => d.message),
    });
  }
  req.validatedQuery = value;
  next();
};

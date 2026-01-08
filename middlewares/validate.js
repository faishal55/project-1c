// middlewares/validate.js
module.exports = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  
  if (error) {
    return res.status(400).json({
      error: "Validasi gagal",
      details: error.details.map((d) => d.message),
    });
  }

  // simpan data yang sudah divalidasi ke req.validatedBody
  req.validatedBody = value;
  next();
};

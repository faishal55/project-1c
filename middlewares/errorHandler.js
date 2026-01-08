// middlewares/errorHandler.js
module.exports = (err, req, res, next) => {
  console.error('Error:', err.message);

  // Kalau error dari MySQL
  if (err.code) {
    return res.status(500).json({
      error: 'Database Error',
      code: err.code,
      message: err.message,
    });
  }

  // Default: 500
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
};

require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const errorHandler = require('./middlewares/errorHandler');

const validate = require('./middlewares/validate');            // untuk body (sudah dibuat sebelumnya)
const validateQuery = require('./middlewares/validateQuery');  // untuk query
const { productSchema } = require('./dto/productSchema');      // Joi schema body
const { listQuerySchema } = require('./dto/listQuerySchema');  // Joi schema query
//--
const app = express();
app.use(express.json());

const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));

// Buat koneksi pool MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'backend_lab',
  port: process.env.DB_PORT || 3306,
});

// Middleware untuk inject pool ke request (biar gampang dipakai di route)
app.use((req, res, next) => {
  req.db = pool;
  next();
});

// --- ROUTES ---
app.get('/products', validateQuery(listQuerySchema), async (req, res, next) => {
  try {
    const { page, limit, q, sort, order } = req.validatedQuery;
    const offset = (page - 1) * limit;

    // WHERE & params
    const where = [];
    const params = [];
    if (q) { where.push('nama LIKE ?'); params.push(`%${q}%`); }
    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

    // total count
    const [countRows] = await req.db.execute(
      `SELECT COUNT(*) AS total FROM products ${whereSql}`, params
    );
    const total = countRows[0].total || 0;

    // data page
    const [rows] = await req.db.execute(
      `SELECT id, nama, harga
         FROM products
         ${whereSql}
         ORDER BY ${sort} ${order.toUpperCase()}
         LIMIT ? OFFSET ?`,
      [...params, Number(limit), Number(offset)]
    );

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: rows,
    });
  } catch (err) {
    next(err);
  }
});
// READ ONE
app.get('/products/:id', async (req, res, next) => {
  try {
    const [rows] = await req.db.execute(
      'SELECT * FROM products WHERE id=?',
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// CREATE (pakai validasi body Joi)
app.post('/products', validate(productSchema), async (req, res, next) => {
  try {
    const { nama, harga } = req.validatedBody;
    const [r] = await req.db.execute(
      'INSERT INTO products(nama,harga) VALUES (?,?)',
      [nama, harga]
    );
    res.status(201).json({ id: r.insertId, nama, harga });
  } catch (err) {
    next(err);
  }
});

// UPDATE (pakai validasi body Joi)
app.put('/products/:id', validate(productSchema), async (req, res, next) => {
  try {
    const { nama, harga } = req.validatedBody;
    await req.db.execute(
      'UPDATE products SET nama=?, harga=? WHERE id=?',
      [nama, harga, req.params.id]
    );
    const [rows] = await req.db.execute('SELECT * FROM products WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});
// --- MIDDLEWARE ERROR HANDLER (paling akhir) ---
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Node running on port ${PORT}`));

//Contoh pemakaian
//# halaman 2, 5 item per halaman, filter nama mengandung "keyboard", sort by harga desc
//curl "http://127.0.0.1:3000/products?page=2&limit=5&q=keyboard&sort=harga&order=desc"

//# halaman 1 default, tanpa filter (limit default 10)
//curl "http://127.0.0.1:3000/products"

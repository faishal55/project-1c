# Setup dan Menjalankan Aplikasi

## 1. Setup Database

### Pastikan MySQL sudah berjalan di Laragon
- Buka Laragon
- Klik tombol "Start All" untuk menjalankan Apache & MySQL

### Buat Database & Tabel
Ada 2 cara:

#### Cara 1: Menggunakan phpMyAdmin
1. Buka http://localhost/phpmyadmin
2. Klik tab "SQL"
3. Copy-paste isi file `setup_database.sql`
4. Klik "Go" untuk menjalankan

#### Cara 2: Menggunakan Command Line (jika MySQL berjalan)
```powershell
C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe -u root < setup_database.sql
```

## 2. Konfigurasi Environment

File `.env` sudah dibuat dengan konfigurasi:
```
DB_HOST=127.0.0.1
DB_USER=root
DB_PASS=
DB_NAME=backend_lab
DB_PORT=3306
PORT=3000
```

Sesuaikan jika perlu (terutama password database).

## 3. Install Dependencies

```powershell
cd c:\laragon\www\project-1c
C:\laragon\bin\nodejs\node-v22\npm.cmd install
```

## 4. Menjalankan Server

```powershell
cd c:\laragon\www\project-1c
C:\laragon\bin\nodejs\node-v22\node.exe index.js
```

Atau menggunakan npm:
```powershell
cd c:\laragon\www\project-1c
C:\laragon\bin\nodejs\node-v22\npm.cmd start
```

Server akan berjalan di: **http://localhost:3000**

## 5. Testing API

### GET - List semua produk dengan pagination
```bash
curl "http://localhost:3000/products"
curl "http://localhost:3000/products?page=1&limit=10"
```

### GET - List produk dengan filter
```bash
curl "http://localhost:3000/products?q=laptop"
curl "http://localhost:3000/products?q=mouse&sort=harga&order=desc"
```

### GET - Detail produk by ID
```bash
curl "http://localhost:3000/products/1"
```

### POST - Tambah produk baru
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d "{\"nama\":\"Monitor\",\"harga\":2500000}"
```

### PUT - Update produk
```bash
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d "{\"nama\":\"Laptop Gaming\",\"harga\":15000000}"
```

## 6. Membuka Web Interface

Buka browser dan akses: **http://localhost:3000**

File `public/index.html` akan dimuat sebagai halaman utama.

## Struktur Project

```
project-1c/
├── .env                      # Konfigurasi environment
├── index.js                  # Main server file
├── package.json              # Dependencies
├── setup_database.sql        # Script setup database
├── db_backend_lab.txt        # Schema database
├── dto/                      # Data Transfer Objects
│   ├── listQuerySchema.js
│   ├── product.dto.js
│   └── productSchema.js
├── middlewares/              # Middleware functions
│   ├── errorHandler.js
│   ├── validate.js
│   ├── validateProduct.js
│   └── validateQuery.js
├── public/                   # Static files
│   └── index.html
└── routes/                   # Route handlers
    └── products.js
```

## Troubleshooting

### Error: MySQL Connection
- Pastikan MySQL di Laragon sudah running
- Cek kredensial di file `.env`
- Test koneksi: `mysql -u root -p`

### Error: Port 3000 already in use
- Ganti PORT di file `.env` ke port lain (misalnya 3001)
- Atau stop aplikasi lain yang menggunakan port 3000

### Error: Cannot find module
- Pastikan sudah install dependencies: `npm install`

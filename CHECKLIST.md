# ⚠️ CHECKLIST - Setup & Troubleshooting

## STATUS SAAT INI:
✅ File-file project sudah lengkap
✅ Dependencies (npm packages) sudah terinstall
✅ Konfigurasi .env sudah ada
❌ MySQL belum berjalan
❌ Database belum dibuat
❌ Server belum bisa running (butuh database)

---

## 🔧 LANGKAH PERBAIKAN:

### 1. JALANKAN MYSQL DI LARAGON
**WAJIB dilakukan dulu!**

```
1. Buka aplikasi Laragon
2. Klik tombol "Start All" (atau "Start" untuk MySQL saja)
3. Tunggu sampai indicator MySQL menjadi hijau
```

**Verifikasi MySQL sudah running:**
```powershell
C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe -u root -e "SELECT 1"
```

Jika berhasil, akan muncul output angka "1".

---

### 2. BUAT DATABASE & TABEL

**Cara 1: Via phpMyAdmin (PALING MUDAH)** ✨
```
1. Pastikan Laragon sudah Start All
2. Buka browser: http://localhost/phpmyadmin
3. Klik tab "SQL" di bagian atas
4. Copy semua isi dari file: setup_database.sql
5. Paste di kolom SQL
6. Klik tombol "Go"
```

**Cara 2: Via Command Line**
```powershell
cd c:\laragon\www\project-1c
C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe -u root < setup_database.sql
```

**Verifikasi database sudah dibuat:**
```powershell
C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe -u root -e "USE backend_lab; SELECT * FROM products;"
```

Harus muncul 3 data: Laptop, Mouse, Keyboard.

---

### 3. JALANKAN SERVER NODE.JS

```powershell
cd c:\laragon\www\project-1c
C:\laragon\bin\nodejs\node-v22\node.exe index.js
```

**Output yang benar:**
```
[dotenv@17.2.2] injecting env (6) from .env...
Node running on port 3000
```

**Jika ada error:**
- Error "ECONNREFUSED" → MySQL belum running (kembali ke langkah 1)
- Error "ER_BAD_DB_ERROR" → Database belum dibuat (kembali ke langkah 2)
- Error "Cannot find module" → Jalankan npm install lagi

---

### 4. TEST API

**Buka terminal BARU** (jangan tutup yang running server)

**Test 1: GET semua products**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/products" -Method Get
```

**Test 2: GET dengan pagination**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/products?page=1&limit=2" -Method Get
```

**Test 3: GET dengan filter**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/products?q=laptop" -Method Get
```

**Test 4: GET by ID**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/products/1" -Method Get
```

**Test 5: POST (tambah product baru)**
```powershell
$body = @{
    nama = "Monitor"
    harga = 2500000
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/products" -Method Post -Body $body -ContentType "application/json"
```

**Test 6: PUT (update product)**
```powershell
$body = @{
    nama = "Laptop Gaming"
    harga = 15000000
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/products/1" -Method Put -Body $body -ContentType "application/json"
```

---

## 📋 VERIFIKASI LENGKAP

Pastikan semua ini ✅:

### File Structure:
- [x] .env
- [x] index.js
- [x] package.json
- [x] setup_database.sql
- [x] dto/listQuerySchema.js
- [x] dto/productSchema.js
- [x] middlewares/validate.js
- [x] middlewares/validateQuery.js
- [x] middlewares/errorHandler.js
- [x] public/index.html (jika ada)
- [x] node_modules/ (folder)

### Services Running:
- [ ] Laragon MySQL (pastikan icon hijau)
- [ ] Node.js server (port 3000)

### Database:
- [ ] Database `backend_lab` exists
- [ ] Table `products` exists
- [ ] Ada 3 data awal (Laptop, Mouse, Keyboard)

### API Endpoints Working:
- [ ] GET /products
- [ ] GET /products/:id
- [ ] POST /products
- [ ] PUT /products/:id

---

## 🐛 TROUBLESHOOTING UMUM

### Error: "ECONNREFUSED" atau "ETIMEDOUT"
**Penyebab:** MySQL tidak berjalan
**Solusi:** Start MySQL di Laragon

### Error: "ER_BAD_DB_ERROR: Unknown database 'backend_lab'"
**Penyebab:** Database belum dibuat
**Solusi:** Import file setup_database.sql

### Error: "ER_ACCESS_DENIED_ERROR"
**Penyebab:** Username/password MySQL salah
**Solusi:** Cek file .env, pastikan DB_USER dan DB_PASS sesuai

### Error: "Port 3000 is already in use"
**Penyebab:** Ada aplikasi lain di port 3000
**Solusi:** 
- Ganti PORT di .env jadi 3001 atau port lain
- Atau stop aplikasi yang pake port 3000

### Error: "Cannot find module 'express'"
**Penyebab:** node_modules belum terinstall
**Solusi:**
```powershell
cd c:\laragon\www\project-1c
C:\laragon\bin\nodejs\node-v22\npm.cmd install
```

---

## ✅ QUICK START (Urutan Benar)

```powershell
# 1. Start Laragon (MySQL)
# → Buka aplikasi Laragon, klik "Start All"

# 2. Import Database (pilih salah satu)
# → Via phpMyAdmin: http://localhost/phpmyadmin
# → Via CLI:
cd c:\laragon\www\project-1c
C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe -u root < setup_database.sql

# 3. Start Server
cd c:\laragon\www\project-1c
C:\laragon\bin\nodejs\node-v22\node.exe index.js

# 4. Test (di terminal baru)
Invoke-RestMethod -Uri "http://localhost:3000/products" -Method Get
```

**Jika semua berhasil, Anda akan melihat:**
```json
{
  "page": 1,
  "limit": 10,
  "total": 3,
  "totalPages": 1,
  "data": [
    {"id": 1, "nama": "Laptop", "harga": 12000000},
    {"id": 2, "nama": "Mouse", "harga": 150000},
    {"id": 3, "nama": "Keyboard", "harga": 300000}
  ]
}
```

---

## 📞 NEED HELP?

Jika masih ada masalah:
1. Cek output error di terminal
2. Cek apakah MySQL benar-benar running di Laragon
3. Pastikan semua langkah di atas sudah dilakukan

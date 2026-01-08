-- Database Setup Script
-- Jalankan script ini di MySQL/phpMyAdmin atau melalui command line

CREATE DATABASE IF NOT EXISTS backend_lab;
USE backend_lab;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  harga INT NOT NULL
);

INSERT INTO products (nama, harga) VALUES
('Laptop', 12000000),
('Mouse', 150000),
('Keyboard', 300000);

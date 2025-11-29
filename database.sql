CREATE DATABASE IF NOT EXISTS perpustakaan;
USE perpustakaan;

CREATE TABLE IF NOT EXISTS buku (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(100),
    penulis VARCHAR(100),
    tahun INT
);

INSERT INTO buku (judul, penulis, tahun) VALUES
('Laskar Pelangi', 'Andrea Hirata', 2005),
('Bumi Manusia', 'Pramoedya Ananta Toer', 1980);
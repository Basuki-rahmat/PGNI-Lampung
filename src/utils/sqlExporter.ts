import { GuruNgaji, Artikel } from '../types';

/**
 * Generates MySQL DDL schema statements
 */
export function generateSQLSchema(): string {
  return `-- ========================================================
-- SCHEMA SQL UNTUK APLIKASI PGNI PROVINSI LAMPUNG
-- Database: pgni_lampung
-- ========================================================

CREATE DATABASE IF NOT EXISTS pgni_lampung;
USE pgni_lampung;

-- 1. Tabel Berita / Artikel
CREATE TABLE IF NOT EXISTS berita (
  id VARCHAR(50) PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  isi TEXT NOT NULL,
  foto LONGTEXT, -- Menyimpan gambar terkompresi (Base64)
  author VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Tabel Guru Ngaji
CREATE TABLE IF NOT EXISTS guru_ngaji (
  id VARCHAR(50) PRIMARY KEY,
  nama VARCHAR(150) NOT NULL,
  nik VARCHAR(16) NOT NULL,
  kabupaten VARCHAR(100) NOT NULL,
  kecamatan VARCHAR(100) NOT NULL,
  desa VARCHAR(100) NOT NULL,
  tempat_mengajar VARCHAR(100) NOT NULL,
  nama_bank VARCHAR(100) NOT NULL,
  no_rek VARCHAR(50) NOT NULL,
  foto LONGTEXT, -- Menyimpan foto terkompresi (Base64)
  registrant_kecamatan VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'Pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Indeks untuk mempercepat pencarian data
CREATE INDEX idx_guru_nik ON guru_ngaji (nik);
CREATE INDEX idx_guru_kab_kec ON guru_ngaji (kabupaten, kecamatan);
`;
}

/**
 * Generates SQL INSERT statements for GuruNgaji and Artikel datasets
 */
export function generateSQLDump(guruList: GuruNgaji[], artikelList: Artikel[]): string {
  let sql = `-- ========================================================
-- BACKUP / EXPORT DATA GURU NGAJI & ARTIKEL PGNI LAMPUNG
-- Tanggal Ekspor: ${new Date().toLocaleString('id-ID')}
-- ========================================================

USE pgni_lampung;

-- Hapus data lama untuk menghindari konflik duplikasi (opsional)
-- TRUNCATE TABLE berita;
-- TRUNCATE TABLE guru_ngaji;

`;

  // 1. Artikel Inserts
  if (artikelList.length > 0) {
    sql += `\n-- --------------------------------------------------------\n`;
    sql += `-- Data untuk tabel 'berita' (${artikelList.length} baris)\n`;
    sql += `-- --------------------------------------------------------\n\n`;
    
    artikelList.forEach(art => {
      // Escape single quotes for SQL safely
      const escapedJudul = art.judul.replace(/'/g, "''");
      const escapedIsi = art.isi.replace(/'/g, "''");
      const escapedAuthor = art.author.replace(/'/g, "''");
      
      sql += `INSERT INTO berita (id, judul, isi, foto, author, created_at) \nVALUES ('${art.id}', '${escapedJudul}', '${escapedIsi}', '${art.foto || ''}', '${escapedAuthor}', '${art.createdAt}');\n\n`;
    });
  }

  // 2. Guru Ngaji Inserts
  if (guruList.length > 0) {
    sql += `\n-- --------------------------------------------------------\n`;
    sql += `-- Data untuk tabel 'guru_ngaji' (${guruList.length} baris)\n`;
    sql += `-- --------------------------------------------------------\n\n`;

    guruList.forEach(guru => {
      const escapedNama = guru.nama.replace(/'/g, "''");
      const escapedNik = guru.nik.replace(/'/g, "''");
      const escapedKab = guru.kabupaten.replace(/'/g, "''");
      const escapedKec = guru.kecamatan.replace(/'/g, "''");
      const escapedDesa = guru.desa.replace(/'/g, "''");
      const escapedTempat = guru.tempatMengajar.replace(/'/g, "''");
      const escapedBank = guru.namaBank.replace(/'/g, "''");
      const escapedNoRek = guru.noRek.replace(/'/g, "''");
      const escapedRegistrant = guru.registrantKecamatan.replace(/'/g, "''");

      sql += `INSERT INTO guru_ngaji (id, nama, nik, kabupaten, kecamatan, desa, tempat_mengajar, nama_bank, no_rek, foto, registrant_kecamatan, created_at, status) \nVALUES ('${guru.id}', '${escapedNama}', '${escapedNik}', '${escapedKab}', '${escapedKec}', '${escapedDesa}', '${escapedTempat}', '${escapedBank}', '${escapedNoRek}', '${guru.foto || ''}', '${escapedRegistrant}', '${guru.createdAt}', '${guru.status}');\n\n`;
    });
  }

  return sql;
}

/**
 * Triggers browser download for a string content as a .sql file
 */
export function downloadSQLFile(filename: string, content: string) {
  const element = document.createElement('a');
  const file = new Blob([content], { type: 'text/plain;charset=utf-8' });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

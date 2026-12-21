
const express = require('express');
const router = express.Router();

const {
  createImunisasi,
  getAllImunisasi,
  getLaporanHarian,
  getImunisasiById,
  updateImunisasi,
  deleteImunisasi
} = require('../controllers/imunisasiController');

const {
  verifyToken,
  verifyAdmin
} = require('../middlewares/authMiddleware');

// Semua fitur imunisasi khusus Admin
router.use(verifyToken, verifyAdmin);

// Menampilkan seluruh data imunisasi
router.get('/', getAllImunisasi);

// Menampilkan laporan imunisasi harian
// Contoh: /imunisasi/laporan/harian?tanggal=2026-12-21
router.get('/laporan/harian', getLaporanHarian);

// Menampilkan detail imunisasi
router.get('/:id', getImunisasiById);

// Menambahkan data imunisasi
router.post('/', createImunisasi);

// Mengubah data imunisasi
router.put('/:id', updateImunisasi);

// Menghapus data imunisasi
router.delete('/:id', deleteImunisasi);

module.exports = router;

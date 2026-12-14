
const express = require('express');
const router = express.Router();

const {
  createImunisasi,
  getAllImunisasi,
  getImunisasiById,
  updateImunisasi,
  deleteImunisasi
} = require('../controllers/imunisasiController');

const {
  verifyToken,
  verifyAdmin
} = require('../middlewares/authMiddleware');

// GET /imunisasi
router.get('/', getAllImunisasi);

// GET /imunisasi/:id
router.get('/:id', getImunisasiById);

// POST /imunisasi (harus login)
router.post('/', verifyToken, createImunisasi);

// PUT /imunisasi/:id (harus login)
router.put('/:id', verifyToken, updateImunisasi);

// DELETE /imunisasi/:id (khusus admin)
router.delete('/:id', verifyToken, verifyAdmin, deleteImunisasi);

module.exports = router;

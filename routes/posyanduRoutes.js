
const express = require('express');
const router = express.Router();

const {
  createPosyandu,
  getAllPosyandu,
  updatePosyandu,
  deletePosyandu
} = require('../controllers/posyanduController');

const {
  verifyToken,
  verifyAdmin
} = require('../middlewares/authMiddleware');

// Semua fitur Posyandu khusus Admin
router.use(verifyToken, verifyAdmin);

// Melihat data Posyandu
router.get('/', getAllPosyandu);

// Menambahkan Posyandu
router.post('/', createPosyandu);

// Mengedit Posyandu
router.put('/:id', updatePosyandu);

// Menghapus Posyandu
router.delete('/:id', deletePosyandu);

module.exports = router;

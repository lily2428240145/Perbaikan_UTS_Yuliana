
const express = require('express');
const router = express.Router();

const {
  getAllVaksin,
  getVaksinById,
  createVaksin,
  updateVaksin,
  deleteVaksin
} = require('../controllers/vaksinController');

const {
  verifyToken,
  verifyAdmin
} = require('../middlewares/authMiddleware');

// Melihat data vaksin: semua pengguna yang login
router.get('/', verifyToken, getAllVaksin);
router.get('/:id', verifyToken, getVaksinById);

// Mengelola data vaksin: khusus admin
router.post('/', verifyToken, verifyAdmin, createVaksin);
router.put('/:id', verifyToken, verifyAdmin, updateVaksin);
router.delete('/:id', verifyToken, verifyAdmin, deleteVaksin);

module.exports = router;

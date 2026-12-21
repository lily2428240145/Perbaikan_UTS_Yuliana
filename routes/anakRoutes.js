
const express = require('express');
const router = express.Router();

const {
  getAllAnak,
  getAnakById,
  createAnak,
  updateAnak,
  deleteAnak
} = require('../controllers/anakController');

const {
  verifyToken,
  verifyAdmin
} = require('../middlewares/authMiddleware');

// Melihat data anak: semua pengguna yang login
router.get('/', verifyToken, getAllAnak);
router.get('/:id', verifyToken, getAnakById);

// Mengelola data anak: khusus admin
router.post('/', verifyToken, verifyAdmin, createAnak);
router.put('/:id', verifyToken, verifyAdmin, updateAnak);
router.delete('/:id', verifyToken, verifyAdmin, deleteAnak);

module.exports = router;

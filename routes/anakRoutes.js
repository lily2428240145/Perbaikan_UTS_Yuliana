const express = require('express');
const router = express.Router();

const {
  createAnak,
  getAllAnak,
  getAnakById,
  updateAnak,
  deleteAnak
} = require('../controllers/anakController');

const {
  verifyToken,
  verifyAdmin
} = require('../middlewares/authMiddleware');

// GET /anak
router.get('/', verifyToken, getAllAnak);

// GET /anak/:id
router.get('/:id', verifyToken, getAnakById);

// POST /anak (harus login)
router.post('/', verifyToken, createAnak);

// PUT /anak/:id (harus login)
router.put('/:id', verifyToken, updateAnak);

// DELETE /anak/:id (khusus admin)
router.delete('/:id', verifyToken, verifyAdmin, deleteAnak);

module.exports = router;
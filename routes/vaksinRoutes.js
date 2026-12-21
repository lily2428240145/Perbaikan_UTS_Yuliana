const express = require('express');
const router = express.Router();

const {
  createVaksin,
  getAllVaksin,
  getVaksinById,
  updateVaksin,
  deleteVaksin
} = require('../controllers/vaksinController');

const {
  verifyToken,
  verifyAdmin
} = require('../middlewares/authMiddleware');

// GET /vaksin
router.get('/', verifyToken, getAllVaksin);

// GET /vaksin/:id
router.get('/:id', verifyToken, getVaksinById);

// POST /vaksin (harus login)
router.post('/', verifyToken, createVaksin);

// PUT /vaksin/:id (harus login)
router.put('/:id', verifyToken, updateVaksin);

// DELETE /vaksin/:id (khusus admin)
router.delete('/:id', verifyToken, verifyAdmin, deleteVaksin);

module.exports = router;
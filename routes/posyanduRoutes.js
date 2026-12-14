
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

// GET /posyandu
router.get('/', getAllPosyandu);

// POST /posyandu (harus login)
router.post('/', verifyToken, createPosyandu);

// PUT /posyandu/:id (harus login)
router.put('/:id', verifyToken, updatePosyandu);

// DELETE /posyandu/:id (khusus admin)
router.delete('/:id', verifyToken, verifyAdmin, deletePosyandu);

module.exports = router;

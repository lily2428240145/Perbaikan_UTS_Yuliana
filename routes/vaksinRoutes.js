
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

// Semua fitur Vaksin khusus Admin
router.use(verifyToken, verifyAdmin);

router.get('/', getAllVaksin);
router.get('/:id', getVaksinById);
router.post('/', createVaksin);
router.put('/:id', updateVaksin);
router.delete('/:id', deleteVaksin);

module.exports = router;

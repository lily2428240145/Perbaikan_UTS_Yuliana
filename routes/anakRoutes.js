
const express = require('express');
const router = express.Router();

const {
  getAllAnak,
  getAnakById,
  getRiwayatImunisasiAnak,
  createAnak,
  updateAnak,
  deleteAnak
} = require('../controllers/anakController');

const {
  verifyToken,
  verifyAdmin
} = require('../middlewares/authMiddleware');

// Semua fitur Anak khusus Admin
router.use(verifyToken, verifyAdmin);

router.get('/', getAllAnak);

// Riwayat imunisasi anak
router.get('/:id/riwayat', getRiwayatImunisasiAnak);

router.get('/:id', getAnakById);
router.post('/', createAnak);
router.put('/:id', updateAnak);
router.delete('/:id', deleteAnak);

module.exports = router;

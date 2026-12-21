const mongoose = require('mongoose');
const Vaksin = require('../models/vaksin');
const Imunisasi = require('../models/imunisasi');

// Menambahkan data vaksin
const createVaksin = async (req, res, next) => {
  try {
    const { namaVaksin, deskripsi, dosis } = req.body;

    const vaksin = await Vaksin.create({
      namaVaksin,
      deskripsi,
      dosis
    });

    res.status(201).json({
      message: 'Data vaksin berhasil ditambahkan',
      data: vaksin
    });
  } catch (error) {
    next(error);
  }
};

// Menampilkan seluruh data vaksin
const getAllVaksin = async (req, res, next) => {
  try {
    const vaksin = await Vaksin.find().sort({ namaVaksin: 1 });

    res.status(200).json({
      message: 'Data vaksin berhasil diambil',
      jumlah: vaksin.length,
      data: vaksin
    });
  } catch (error) {
    next(error);
  }
};

// Menampilkan detail vaksin
const getVaksinById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID vaksin tidak valid'
      });
    }

    const vaksin = await Vaksin.findById(id);

    if (!vaksin) {
      return res.status(404).json({
        message: 'Data vaksin tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data vaksin berhasil ditemukan',
      data: vaksin
    });
  } catch (error) {
    next(error);
  }
};

// Mengubah data vaksin
const updateVaksin = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID vaksin tidak valid'
      });
    }

    const vaksin = await Vaksin.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!vaksin) {
      return res.status(404).json({
        message: 'Data vaksin tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data vaksin berhasil diperbarui',
      data: vaksin
    });
  } catch (error) {
    next(error);
  }
};

// Menghapus data vaksin
const deleteVaksin = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID vaksin tidak valid'
      });
    }

    // Vaksin yang sudah digunakan tidak boleh dihapus
    const memilikiRiwayat = await Imunisasi.exists({
      vaksinId: id
    });

    if (memilikiRiwayat) {
      return res.status(400).json({
        message: 'Data vaksin tidak dapat dihapus karena sudah digunakan dalam riwayat imunisasi'
      });
    }

    const vaksin = await Vaksin.findByIdAndDelete(id);

    if (!vaksin) {
      return res.status(404).json({
        message: 'Data vaksin tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data vaksin berhasil dihapus'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createVaksin,
  getAllVaksin,
  getVaksinById,
  updateVaksin,
  deleteVaksin
};
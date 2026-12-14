
const mongoose = require('mongoose');
const Posyandu = require('../models/Posyandu');

// Menambahkan data posyandu
const createPosyandu = async (req, res, next) => {
  try {
    const { kode, nama } = req.body;

    const posyandu = await Posyandu.create({
      kode,
      nama
    });

    res.status(201).json({
      message: 'Data posyandu berhasil ditambahkan',
      data: posyandu
    });
  } catch (error) {
    next(error);
  }
};

// Menampilkan seluruh data posyandu
const getAllPosyandu = async (req, res, next) => {
  try {
    const posyandu = await Posyandu.find();

    res.status(200).json({
      message: 'Data posyandu berhasil diambil',
      data: posyandu
    });
  } catch (error) {
    next(error);
  }
};

// Mengubah data posyandu
const updatePosyandu = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID posyandu tidak valid'
      });
    }

    const posyandu = await Posyandu.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!posyandu) {
      return res.status(404).json({
        message: 'Data posyandu tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data posyandu berhasil diperbarui',
      data: posyandu
    });
  } catch (error) {
    next(error);
  }
};

// Menghapus data posyandu
const deletePosyandu = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID posyandu tidak valid'
      });
    }

    const posyandu = await Posyandu.findByIdAndDelete(id);

    if (!posyandu) {
      return res.status(404).json({
        message: 'Data posyandu tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data posyandu berhasil dihapus'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPosyandu,
  getAllPosyandu,
  updatePosyandu,
  deletePosyandu
};


const mongoose = require('mongoose');
const Anak = require('../models/anak');
const Imunisasi = require('../models/imunisasi');

// Menambahkan data anak
const createAnak = async (req, res, next) => {
  try {
    const {
      namaAnak,
      tanggalLahir,
      jenisKelamin,
      orangTua,
      alamat
    } = req.body;

    const anak = await Anak.create({
      namaAnak,
      tanggalLahir,
      jenisKelamin,
      orangTua,
      alamat
    });

    res.status(201).json({
      message: 'Data anak berhasil ditambahkan',
      data: anak
    });
  } catch (error) {
    next(error);
  }
};

// Menampilkan seluruh data anak
const getAllAnak = async (req, res, next) => {
  try {
    const anak = await Anak.find().sort({ namaAnak: 1 });

    res.status(200).json({
      message: 'Data anak berhasil diambil',
      jumlah: anak.length,
      data: anak
    });
  } catch (error) {
    next(error);
  }
};

// Menampilkan detail anak
const getAnakById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID anak tidak valid'
      });
    }

    const anak = await Anak.findById(id);

    if (!anak) {
      return res.status(404).json({
        message: 'Data anak tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data anak berhasil ditemukan',
      data: anak
    });
  } catch (error) {
    next(error);
  }
};

// Menampilkan riwayat imunisasi anak
const getRiwayatImunisasiAnak = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID anak tidak valid'
      });
    }

    const anak = await Anak.findById(id);

    if (!anak) {
      return res.status(404).json({
        message: 'Data anak tidak ditemukan'
      });
    }

    const riwayat = await Imunisasi.find({
      anakId: id
    })
      .populate('vaksinId', 'namaVaksin dosis')
      .populate('posyanduId', 'nama kode')
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Riwayat imunisasi berhasil diambil',
      data: {
        anak,
        jumlahKunjungan: riwayat.length,
        riwayat
      }
    });
  } catch (error) {
    next(error);
  }
};

// Mengubah data anak
const updateAnak = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID anak tidak valid'
      });
    }

    const anak = await Anak.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!anak) {
      return res.status(404).json({
        message: 'Data anak tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data anak berhasil diperbarui',
      data: anak
    });
  } catch (error) {
    next(error);
  }
};

// Menghapus data anak
const deleteAnak = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID anak tidak valid'
      });
    }

    const memilikiRiwayat = await Imunisasi.exists({
      anakId: id
    });

    if (memilikiRiwayat) {
      return res.status(400).json({
        message: 'Data anak tidak dapat dihapus karena sudah memiliki riwayat imunisasi'
      });
    }

    const anak = await Anak.findByIdAndDelete(id);

    if (!anak) {
      return res.status(404).json({
        message: 'Data anak tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data anak berhasil dihapus'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAnak,
  getAllAnak,
  getAnakById,
  getRiwayatImunisasiAnak,
  updateAnak,
  deleteAnak
};


const mongoose = require('mongoose');
const Imunisasi = require('../models/imunisasi');
const Counter = require('../models/Counter');

// Membuat nomor catatan otomatis
const generateNoCatatan = async () => {
  const sekarang = new Date();

  // Format tanggal untuk nomor: MMDDYY
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0');
  const tanggal = String(sekarang.getDate()).padStart(2, '0');
  const tahun = String(sekarang.getFullYear()).slice(-2);

  const tanggalFormat = `${bulan}${tanggal}${tahun}`;

  // ID counter berdasarkan tanggal agar urutan dimulai dari 001 setiap hari
  const counterId = `IMN-${tanggalFormat}`;

  let counter;

  try {
    counter = await Counter.findOneAndUpdate(
      { _id: counterId },
      { $inc: { sequence: 1 } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      }
    );
  } catch (error) {
    // Menangani kemungkinan dua permintaan pertama datang bersamaan
    if (error.code !== 11000) {
      throw error;
    }

    counter = await Counter.findOneAndUpdate(
      { _id: counterId },
      { $inc: { sequence: 1 } },
      { new: true }
    );
  }

  const nomorUrut = String(counter.sequence).padStart(3, '0');

  return `IMN-${tanggalFormat}-${nomorUrut}`;
};

// Menambahkan data imunisasi
const createImunisasi = async (req, res, next) => {
  try {
    const {
      anakId,
      vaksinId,
      namaAnak,
      usiaBulan,
      jenisVaksin,
      orangTua,
      posyanduId
    } = req.body;

    const noCatatan = await generateNoCatatan();

    const imunisasi = await Imunisasi.create({
      noCatatan,
      anakId,
      vaksinId,
      namaAnak,
      usiaBulan,
      jenisVaksin,
      orangTua,
      posyanduId
    });

    res.status(201).json({
      message: 'Data imunisasi berhasil ditambahkan',
      data: imunisasi
    });
  } catch (error) {
    next(error);
  }
};

// Menampilkan seluruh data imunisasi
const getAllImunisasi = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.jenisVaksin) {
      filter.jenisVaksin = req.query.jenisVaksin;
    }

    const imunisasi = await Imunisasi.find(filter)
      .select('_id noCatatan namaAnak usiaBulan jenisVaksin anakId vaksinId createdAt');

    res.status(200).json({
      message: 'Data imunisasi berhasil diambil',
      jumlah: imunisasi.length,
      data: imunisasi
    });
  } catch (error) {
    next(error);
  }
};

// Menampilkan detail imunisasi
const getImunisasiById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID imunisasi tidak valid'
      });
    }

    const imunisasi = await Imunisasi.findById(id)
      .populate('posyanduId', 'kode nama')
      .populate('anakId')
      .populate('vaksinId');

    if (!imunisasi) {
      return res.status(404).json({
        message: 'Data imunisasi tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data imunisasi berhasil ditemukan',
      data: imunisasi
    });
  } catch (error) {
    next(error);
  }
};

// Mengubah data imunisasi
const updateImunisasi = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID imunisasi tidak valid'
      });
    }

    // Nomor catatan tidak boleh diubah melalui form edit
    const { noCatatan, ...dataUpdate } = req.body;

    const imunisasi = await Imunisasi.findByIdAndUpdate(
      id,
      dataUpdate,
      {
        new: true,
        runValidators: true
      }
    );

    if (!imunisasi) {
      return res.status(404).json({
        message: 'Data imunisasi tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data imunisasi berhasil diperbarui',
      data: imunisasi
    });
  } catch (error) {
    next(error);
  }
};

// Menghapus data imunisasi
const deleteImunisasi = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Format ID imunisasi tidak valid'
      });
    }

    const imunisasi = await Imunisasi.findByIdAndDelete(id);

    if (!imunisasi) {
      return res.status(404).json({
        message: 'Data imunisasi tidak ditemukan'
      });
    }

    res.status(200).json({
      message: 'Data imunisasi berhasil dihapus'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createImunisasi,
  getAllImunisasi,
  getImunisasiById,
  updateImunisasi,
  deleteImunisasi
};

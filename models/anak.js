
const mongoose = require('mongoose');

const anakSchema = new mongoose.Schema({
  namaAnak: {
    type: String,
    required: [true, 'Nama anak wajib diisi'],
    trim: true
  },

  tanggalLahir: {
    type: Date,
    required: [true, 'Tanggal lahir wajib diisi']
  },

  jenisKelamin: {
    type: String,
    enum: ['Laki-laki', 'Perempuan'],
    required: [true, 'Jenis kelamin wajib dipilih']
  },

  orangTua: {
    nama: {
      type: String,
      required: [true, 'Nama orang tua wajib diisi'],
      trim: true
    },

    telepon: {
      type: String,
      required: [true, 'Nomor telepon wajib diisi'],
      trim: true
    }
  },

  alamat: {
    type: String,
    required: [true, 'Alamat wajib diisi'],
    trim: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  versionKey: false
});

module.exports = mongoose.model('Anak', anakSchema);

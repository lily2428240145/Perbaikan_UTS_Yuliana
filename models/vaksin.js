
const mongoose = require('mongoose');

const vaksinSchema = new mongoose.Schema({
  namaVaksin: {
    type: String,
    required: [true, 'Nama vaksin wajib diisi'],
    unique: true,
    trim: true
  },

  deskripsi: {
    type: String,
    trim: true,
    default: ''
  },

  dosis: {
    type: String,
    trim: true,
    default: ''
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  versionKey: false
});

module.exports = mongoose.model('Vaksin', vaksinSchema);

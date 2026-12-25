
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const posyanduRoutes = require('./routes/posyanduRoutes');
const imunisasiRoutes = require('./routes/imunisasiRoutes');
const anakRoutes = require('./routes/anakRoutes');
const vaksinRoutes = require('./routes/vaksinRoutes');

const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Halaman utama untuk mengecek API
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API Pencatatan Imunisasi berjalan!'
  });
});

// Pastikan database terhubung sebelum mengakses API
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// Routes
app.use('/auth', authRoutes);
app.use('/posyandu', posyanduRoutes);
app.use('/imunisasi', imunisasiRoutes);
app.use('/anak', anakRoutes);
app.use('/vaksin', vaksinRoutes);

// Penanganan URL tidak ditemukan
app.use(notFoundHandler);

// Penanganan error
app.use(errorHandler);

// Jalankan server hanya ketika dijalankan secara lokal
if (require.main === module) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;

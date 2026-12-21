
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register dinonaktifkan karena aplikasi khusus admin
const register = async (req, res) => {
  return res.status(403).json({
    message: 'Pendaftaran akun dinonaktifkan. Aplikasi hanya untuk admin.'
  });
};

// Login khusus admin
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email dan password wajib diisi'
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        message: 'Email atau password salah'
      });
    }

    const passwordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordValid) {
      return res.status(401).json({
        message: 'Email atau password salah'
      });
    }

    // Hanya akun admin yang boleh login
    if (user.role !== 'admin') {
      return res.status(403).json({
        message: 'Akses ditolak. Aplikasi hanya dapat digunakan oleh admin.'
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'Konfigurasi JWT_SECRET belum tersedia'
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d'
      }
    );

    res.status(200).json({
      message: 'Login admin berhasil',
      token,
      data: {
        id: user._id,
        nama: user.nama,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login
};

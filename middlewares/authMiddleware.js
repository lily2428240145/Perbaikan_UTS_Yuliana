
const jwt = require('jsonwebtoken');

// Memeriksa token JWT
const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Token tidak ditemukan. Silakan login.'
      });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token tidak valid atau sudah kedaluwarsa'
    });
  }
};

// Memeriksa role admin
const verifyAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Akses ditolak. Hanya admin yang diperbolehkan.'
    });
  }

  next();
};

module.exports = {
  verifyToken,
  verifyAdmin
};

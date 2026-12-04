const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'gymlocator_secret_key_2026';

const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      ok: false,
      codigo: 'TOKEN_REQUERIDO',
      mensaje: 'Acceso denegado. No se proporcionó un token de autenticación.',
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      codigo: 'TOKEN_INVALIDO',
      mensaje: 'El token ha expirado o no es válido.',
    });
  }
};

module.exports = verificarToken;
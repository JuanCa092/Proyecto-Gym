const verificarRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'Usuario no autenticado.',
      });
    }


    if (req.usuario.rol === 'ADMIN') {
      return next();
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        ok: false,
        codigo: 'ROL_NO_AUTORIZADO',
        mensaje: `Acceso denegado. Se requiere: ${rolesPermitidos.join(', ')}.`,
      });
    }

    next();
  };
};

module.exports = verificarRol;
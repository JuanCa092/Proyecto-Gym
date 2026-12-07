const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'gymlocator_secret_key_2026';
const MAX_INTENTOS = 3;

const obtenerRutaPorRol = (rol) => {
  switch (rol) {
    case 'ADMIN':
      return '/admin';
    case 'ENCARGADO_TI':
      return '/tic';
    case 'ENTRENADOR':
      return '/entrenador';
    case 'CLIENTE':
    default:
      return '/';
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password || !email.trim() || !password.trim()) {
      return res.status(400).json({
        ok: false,
        codigo: 'CAMPOS_INCOMPLETOS',
        mensaje: 'Por favor ingresa tu correo electrónico y contraseña.',
      });
    }

    const [rows] = await pool.query(
      'SELECT * FROM usuarios WHERE email = ? LIMIT 1',
      [email.trim().toLowerCase()]
    );
    const usuario = rows[0];

    if (!usuario) {
      return res.status(401).json({
        ok: false,
        codigo: 'CREDENCIALES_INVALIDAS',
        mensaje: 'Correo electrónico o contraseña incorrectos.',
      });
    }

    if (usuario.estado === 0) {
      return res.status(403).json({
        ok: false,
        codigo: 'CUENTA_INACTIVA',
        mensaje: 'Tu cuenta se encuentra desactivada. Comunícate con administración.',
      });
    }

    if (usuario.bloqueado === 1) {
      return res.status(423).json({
        ok: false,
        codigo: 'CUENTA_BLOQUEADA',
        mensaje: 'Cuenta bloqueada por superar el límite de intentos fallidos.',
      });
    }

    const passwordValida = await bcrypt.compare(password, usuario.password_hash);

    if (!passwordValida) {
      const nuevosIntentos = usuario.intentos_fallidos + 1;
      const debeBloquear = nuevosIntentos >= MAX_INTENTOS ? 1 : 0;

      await pool.query(
        'UPDATE usuarios SET intentos_fallidos = ?, bloqueado = ? WHERE id_usuario = ?',
        [nuevosIntentos, debeBloquear, usuario.id_usuario]
      );

      if (debeBloquear) {
        return res.status(423).json({
          ok: false,
          codigo: 'CUENTA_BLOQUEADA',
          mensaje: `Contraseña incorrecta. Has alcanzado ${MAX_INTENTOS} intentos fallidos y tu cuenta ha sido bloqueada.`,
          intentos_fallidos: nuevosIntentos,
        });
      }

      return res.status(401).json({
        ok: false,
        codigo: 'CREDENCIALES_INVALIDAS',
        mensaje: `Contraseña incorrecta. Te quedan ${MAX_INTENTOS - nuevosIntentos} intento(s) antes del bloqueo.`,
        intentos_fallidos: nuevosIntentos,
      });
    }

    await pool.query(
      'UPDATE usuarios SET intentos_fallidos = 0, ultimo_acceso = NOW() WHERE id_usuario = ?',
      [usuario.id_usuario]
    );

    const payload = {
      id_usuario: usuario.id_usuario,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      rol: usuario.rol,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '4h' });

    return res.status(200).json({
      ok: true,
      mensaje: `Bienvenido, ${usuario.nombre}`,
      token,
      redirectTo: obtenerRutaPorRol(usuario.rol),
      usuario: {
        id_usuario: usuario.id_usuario,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        tipo_doc: usuario.tipo_doc,
        num_doc: usuario.num_doc,
        email: usuario.email,
        telefono: usuario.telefono,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({
      ok: false,
      codigo: 'ERROR_SERVIDOR',
      mensaje: 'Error interno al procesar el inicio de sesión.',
    });
  }
};

const register = async (req, res) => {
  try {
    const {
      nombre,
      apellido,
      tipo_doc = 'CC',
      num_doc,
      email,
      telefono,
      password,
      // Public registration is always for CLIENTE.
    } = req.body;

    if (!nombre || !apellido || !num_doc || !email || !telefono || !password) {
      return res.status(400).json({
        ok: false,
        codigo: 'CAMPOS_INCOMPLETOS',
        mensaje: 'Todos los campos son obligatorios.',
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const rol = 'CLIENTE';

    const passwordSalt = passwordHash.slice(0, 29);
    const [result] = await pool.query(
      `INSERT INTO usuarios
        (nombre, apellido, tipo_doc, num_doc, email, telefono, password_salt, password_hash, rol)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nombre.trim(),
        apellido.trim(),
        tipo_doc,
        String(num_doc).trim(),
        email.trim().toLowerCase(),
        telefono.trim(),
        passwordSalt,
        passwordHash,
        rol,
      ]
    );

    return res.status(201).json({
      ok: true,
      mensaje: 'Usuario registrado correctamente.',
      usuario: {
        id_usuario: result.insertId,
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        email: email.trim().toLowerCase(),
        rol,
      },
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        ok: false,
        codigo: 'REGISTRO_DUPLICADO',
        mensaje: 'El correo electrónico o el documento ya se encuentran registrados.',
      });
    }
    console.error('Error en register:', error);
    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno al registrar el usuario.',
    });
  }
};

const getPerfil = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id_usuario, nombre, apellido, tipo_doc, num_doc, email, telefono, rol, ultimo_acceso
       FROM usuarios
       WHERE id_usuario = ? AND estado = 1
       LIMIT 1`,
      [req.usuario.id_usuario]
    );

    if (rows.length === 0) {
      return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado.' });
    }

    return res.status(200).json({ ok: true, usuario: rows[0] });
  } catch (error) {
    console.error('Error en getPerfil:', error);
    return res.status(500).json({ ok: false, mensaje: 'Error al obtener el perfil.' });
  }
};

module.exports = {
  login,
  register,
  getPerfil,
};
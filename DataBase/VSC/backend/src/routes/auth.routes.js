const express = require('express');
const router = express.Router();
const { login, register, getPerfil } = require('../controllers/auth.controller');
const verificarToken = require('../middlewares/verificartoken');

router.post('/login', login);
router.post('/register', register);
router.get('/perfil', verificarToken, getPerfil);

module.exports = router;
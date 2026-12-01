const express = require('express');
const { login, perfil } = require('../controllers/auth.controller');
const verificarToken = require('../middlewares/verificartoken');

const router = express.Router();

router.post('/login', login);
router.get('/perfil', verificarToken, perfil);

module.exports = router;

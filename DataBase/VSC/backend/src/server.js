const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({
  origin(origin, callback) {
    if (!origin || /^http:\/\/localhost:\d+$/.test(origin) || /^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Origen no permitido por CORS'));
  },
  credentials: true,
}));
app.use(express.json());

// Rutas de autenticación
app.use('/api/auth', authRoutes);

// Ruta de verificación de estado
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, modo: 'MOCK', servicio: 'GymLocator API' });
});

app.listen(PORT, () => {
  console.log(`Servidor GymLocator corriendo en http://localhost:${PORT}`);
});
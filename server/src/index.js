import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import equiposRouter from './routes/equipos.js';
import tecnicosRouter from './routes/tecnicos.js';
import piezasRouter from './routes/piezas.js';
import ordenesRouter from './routes/ordenes.js';
import kpisRouter from './routes/kpis.js';
import simulacionRouter from './routes/simulacion.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Ruta de salud
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', servicio: 'Sistema de Mantenimiento WEC WCF', fecha: new Date().toISOString() });
});

// Rutas de negocio
app.use('/api/equipos', equiposRouter);
app.use('/api/tecnicos', tecnicosRouter);
app.use('/api/piezas', piezasRouter);
app.use('/api/ordenes', ordenesRouter);
app.use('/api/kpis', kpisRouter);
app.use('/api/simulacion', simulacionRouter);

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Recurso no encontrado' });
});

// Manejador de errores centralizado
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err?.name === 'ZodError') {
    return res.status(400).json({ error: 'Datos invalidos', detalles: err.issues });
  }
  res.status(500).json({ error: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API de Mantenimiento WEC WCF escuchando en http://localhost:${PORT}`);
});

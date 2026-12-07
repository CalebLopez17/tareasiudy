import { Router } from 'express';
import { prisma } from '../db.js';

const router = Router();

// GET /api/piezas
router.get('/', async (_req, res, next) => {
  try {
    const piezas = await prisma.pieza.findMany({ orderBy: { codigo: 'asc' } });
    res.json(piezas);
  } catch (e) { next(e); }
});

export default router;

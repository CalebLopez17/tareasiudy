import { Router } from 'express';
import { prisma } from '../db.js';

const router = Router();

// GET /api/tecnicos
router.get('/', async (_req, res, next) => {
  try {
    const tecnicos = await prisma.tecnico.findMany({
      orderBy: { nombre: 'asc' },
      include: { _count: { select: { ordenes: true } } },
    });
    res.json(tecnicos);
  } catch (e) { next(e); }
});

export default router;

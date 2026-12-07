import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';

const router = Router();

const equipoSchema = z.object({
  codigo: z.string().min(2),
  nombre: z.string().min(2),
  linea: z.string().min(1),
  ubicacion: z.string().min(1),
  estado: z.enum(['OPERATIVO', 'EN_MANTENIMIENTO', 'FUERA_SERVICIO']).default('OPERATIVO'),
  fechaInstalacion: z.string().optional().nullable(),
});

// GET /api/equipos
router.get('/', async (_req, res, next) => {
  try {
    const equipos = await prisma.equipo.findMany({
      orderBy: { codigo: 'asc' },
      include: { _count: { select: { ordenes: true } } },
    });
    res.json(equipos);
  } catch (e) { next(e); }
});

// GET /api/equipos/:id
router.get('/:id', async (req, res, next) => {
  try {
    const equipo = await prisma.equipo.findUnique({
      where: { id: req.params.id },
      include: { ordenes: { orderBy: { fechaSolicitud: 'desc' }, take: 20 } },
    });
    if (!equipo) return res.status(404).json({ error: 'Equipo no encontrado' });
    res.json(equipo);
  } catch (e) { next(e); }
});

// POST /api/equipos
router.post('/', async (req, res, next) => {
  try {
    const data = equipoSchema.parse(req.body);
    const equipo = await prisma.equipo.create({
      data: {
        ...data,
        fechaInstalacion: data.fechaInstalacion ? new Date(data.fechaInstalacion) : null,
      },
    });
    res.status(201).json(equipo);
  } catch (e) { next(e); }
});

// PUT /api/equipos/:id
router.put('/:id', async (req, res, next) => {
  try {
    const data = equipoSchema.partial().parse(req.body);
    const equipo = await prisma.equipo.update({
      where: { id: req.params.id },
      data: {
        ...data,
        ...(data.fechaInstalacion !== undefined
          ? { fechaInstalacion: data.fechaInstalacion ? new Date(data.fechaInstalacion) : null }
          : {}),
      },
    });
    res.json(equipo);
  } catch (e) { next(e); }
});

// DELETE /api/equipos/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.equipo.delete({ where: { id: req.params.id } });
    res.status(204).end();
  } catch (e) { next(e); }
});

export default router;

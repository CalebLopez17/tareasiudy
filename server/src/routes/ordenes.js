import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';

const router = Router();

const TIPOS = ['PREVENTIVO', 'CORRECTIVO', 'PREDICTIVO'];
const PRIORIDADES = ['BAJA', 'MEDIA', 'ALTA', 'CRITICA'];
const ESTADOS = ['ABIERTA', 'EN_PROGRESO', 'EN_ESPERA', 'CERRADA'];

const ordenCreateSchema = z.object({
  equipoId: z.string().min(1),
  tecnicoId: z.string().optional().nullable(),
  tipo: z.enum(TIPOS),
  prioridad: z.enum(PRIORIDADES).default('MEDIA'),
  estado: z.enum(ESTADOS).default('ABIERTA'),
  descripcion: z.string().min(3),
  fechaSolicitud: z.string().optional(),
  fechaInicio: z.string().optional().nullable(),
  fechaCierre: z.string().optional().nullable(),
  costo: z.number().nonnegative().optional(),
  horasTrabajo: z.number().nonnegative().optional(),
});

const ordenUpdateSchema = ordenCreateSchema.partial();

const estadoSchema = z.object({ estado: z.enum(ESTADOS) });

async function generarFolio() {
  const year = new Date().getFullYear();
  let n = (await prisma.ordenMantenimiento.count()) + 1;
  let folio = `OM-${year}-${String(n).padStart(4, '0')}`;
  while (await prisma.ordenMantenimiento.findUnique({ where: { folio } })) {
    n += 1;
    folio = `OM-${year}-${String(n).padStart(4, '0')}`;
  }
  return folio;
}

function parseDates(obj) {
  const out = {};
  for (const key of ['fechaSolicitud', 'fechaInicio', 'fechaCierre']) {
    if (obj[key] !== undefined) {
      out[key] = obj[key] ? new Date(obj[key]) : null;
    }
  }
  return out;
}

// GET /api/ordenes?estado=&tipo=&prioridad=&equipoId=&tecnicoId=
router.get('/', async (req, res, next) => {
  try {
    const { estado, tipo, prioridad, equipoId, tecnicoId } = req.query;
    const where = {};
    if (estado) where.estado = estado;
    if (tipo) where.tipo = tipo;
    if (prioridad) where.prioridad = prioridad;
    if (equipoId) where.equipoId = equipoId;
    if (tecnicoId) where.tecnicoId = tecnicoId;

    const ordenes = await prisma.ordenMantenimiento.findMany({
      where,
      orderBy: { fechaSolicitud: 'desc' },
      include: {
        equipo: { select: { id: true, codigo: true, nombre: true, linea: true } },
        tecnico: { select: { id: true, nombre: true, especialidad: true } },
        piezas: { include: { pieza: true } },
      },
    });
    res.json(ordenes);
  } catch (e) { next(e); }
});

// GET /api/ordenes/:id
router.get('/:id', async (req, res, next) => {
  try {
    const orden = await prisma.ordenMantenimiento.findUnique({
      where: { id: req.params.id },
      include: {
        equipo: true,
        tecnico: true,
        piezas: { include: { pieza: true } },
      },
    });
    if (!orden) return res.status(404).json({ error: 'Orden no encontrada' });
    res.json(orden);
  } catch (e) { next(e); }
});

// POST /api/ordenes
router.post('/', async (req, res, next) => {
  try {
    const data = ordenCreateSchema.parse(req.body);
    const equipo = await prisma.equipo.findUnique({ where: { id: data.equipoId } });
    if (!equipo) return res.status(400).json({ error: 'El equipo indicado no existe' });

    const folio = await generarFolio();
    const orden = await prisma.ordenMantenimiento.create({
      data: {
        folio,
        equipoId: data.equipoId,
        tecnicoId: data.tecnicoId || null,
        tipo: data.tipo,
        prioridad: data.prioridad,
        estado: data.estado,
        descripcion: data.descripcion,
        costo: data.costo ?? 0,
        horasTrabajo: data.horasTrabajo ?? 0,
        fechaSolicitud: data.fechaSolicitud ? new Date(data.fechaSolicitud) : new Date(),
        ...parseDates({
          fechaInicio: data.fechaInicio,
          fechaCierre: data.fechaCierre,
        }),
      },
      include: { equipo: true, tecnico: true },
    });
    res.status(201).json(orden);
  } catch (e) { next(e); }
});

// PUT /api/ordenes/:id
router.put('/:id', async (req, res, next) => {
  try {
    const data = ordenUpdateSchema.parse(req.body);
    const orden = await prisma.ordenMantenimiento.update({
      where: { id: req.params.id },
      data: {
        ...(data.equipoId !== undefined ? { equipoId: data.equipoId } : {}),
        ...(data.tecnicoId !== undefined ? { tecnicoId: data.tecnicoId || null } : {}),
        ...(data.tipo !== undefined ? { tipo: data.tipo } : {}),
        ...(data.prioridad !== undefined ? { prioridad: data.prioridad } : {}),
        ...(data.estado !== undefined ? { estado: data.estado } : {}),
        ...(data.descripcion !== undefined ? { descripcion: data.descripcion } : {}),
        ...(data.costo !== undefined ? { costo: data.costo } : {}),
        ...(data.horasTrabajo !== undefined ? { horasTrabajo: data.horasTrabajo } : {}),
        ...parseDates(data),
      },
      include: { equipo: true, tecnico: true },
    });
    res.json(orden);
  } catch (e) { next(e); }
});

// PATCH /api/ordenes/:id/estado
router.patch('/:id/estado', async (req, res, next) => {
  try {
    const { estado } = estadoSchema.parse(req.body);
    const actual = await prisma.ordenMantenimiento.findUnique({ where: { id: req.params.id } });
    if (!actual) return res.status(404).json({ error: 'Orden no encontrada' });

    const patch = { estado };
    if (estado === 'EN_PROGRESO' && !actual.fechaInicio) patch.fechaInicio = new Date();
    if (estado === 'CERRADA') {
      if (!actual.fechaInicio) patch.fechaInicio = new Date();
      patch.fechaCierre = new Date();
    }

    const orden = await prisma.ordenMantenimiento.update({
      where: { id: req.params.id },
      data: patch,
      include: { equipo: true, tecnico: true },
    });
    res.json(orden);
  } catch (e) { next(e); }
});

// DELETE /api/ordenes/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.ordenMantenimiento.delete({ where: { id: req.params.id } });
    res.status(204).end();
  } catch (e) { next(e); }
});

export default router;

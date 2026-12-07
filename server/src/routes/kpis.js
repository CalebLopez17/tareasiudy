import { Router } from 'express';
import { prisma } from '../db.js';

const router = Router();

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function promedio(nums) {
  if (!nums.length) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function redondear(n, dec = 2) {
  const f = 10 ** dec;
  return Math.round(n * f) / f;
}

// GET /api/kpis
router.get('/', async (_req, res, next) => {
  try {
    const ordenes = await prisma.ordenMantenimiento.findMany({
      include: { equipo: { select: { id: true, codigo: true, nombre: true } } },
    });

    const total = ordenes.length;
    const porEstado = (estado) => ordenes.filter((o) => o.estado === estado).length;
    const porTipo = (tipo) => ordenes.filter((o) => o.tipo === tipo).length;

    const abiertas = porEstado('ABIERTA');
    const enProgreso = porEstado('EN_PROGRESO');
    const enEspera = porEstado('EN_ESPERA');
    const cerradas = porEstado('CERRADA');

    const preventivos = porTipo('PREVENTIVO');
    const correctivos = porTipo('CORRECTIVO');
    const predictivos = porTipo('PREDICTIVO');

    // MTTR: tiempo medio de reparacion (horas) de correctivos cerrados
    const correctivosCerrados = ordenes.filter(
      (o) => o.tipo === 'CORRECTIVO' && o.estado === 'CERRADA' && o.fechaInicio && o.fechaCierre
    );
    const mttrHoras = promedio(
      correctivosCerrados.map(
        (o) => (new Date(o.fechaCierre) - new Date(o.fechaInicio)) / (1000 * 60 * 60)
      )
    );

    // MTBF: tiempo medio entre fallos por equipo (dias) usando correctivos
    const fallosPorEquipo = new Map();
    for (const o of ordenes) {
      if (o.tipo !== 'CORRECTIVO') continue;
      const fecha = new Date(o.fechaCierre || o.fechaSolicitud);
      if (!fallosPorEquipo.has(o.equipoId)) fallosPorEquipo.set(o.equipoId, []);
      fallosPorEquipo.get(o.equipoId).push(fecha.getTime());
    }
    const gapsDias = [];
    for (const fechas of fallosPorEquipo.values()) {
      fechas.sort((a, b) => a - b);
      for (let i = 1; i < fechas.length; i += 1) {
        gapsDias.push((fechas[i] - fechas[i - 1]) / (1000 * 60 * 60 * 24));
      }
    }
    const mtbfDias = promedio(gapsDias);

    // Ordenes por mes (ultimos 6 meses)
    const ahora = new Date();
    const ordenesPorMes = [];
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(ahora.getFullYear(), ahora.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const count = ordenes.filter((o) => {
        const f = new Date(o.fechaSolicitud);
        const k = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}`;
        return k === key;
      }).length;
      ordenesPorMes.push({ mes: key, nombre: MESES[d.getMonth()], total: count });
    }

    const costoTotal = ordenes.reduce((a, o) => a + (o.costo || 0), 0);
    const criticasAbiertas = ordenes.filter(
      (o) => o.prioridad === 'CRITICA' && o.estado !== 'CERRADA'
    ).length;

    res.json({
      totalOrdenes: total,
      abiertas,
      enProgreso,
      enEspera,
      cerradas,
      preventivos,
      correctivos,
      predictivos,
      mttrHoras: redondear(mttrHoras, 2),
      mtbfDias: redondear(mtbfDias, 2),
      porcentajePreventivo: total ? redondear((preventivos / total) * 100, 1) : 0,
      costoTotal: redondear(costoTotal, 2),
      criticasAbiertas,
      ordenesPorMes,
      ordenesPorEstado: [
        { estado: 'ABIERTA', total: abiertas },
        { estado: 'EN_PROGRESO', total: enProgreso },
        { estado: 'EN_ESPERA', total: enEspera },
        { estado: 'CERRADA', total: cerradas },
      ],
      ordenesPorTipo: [
        { tipo: 'PREVENTIVO', total: preventivos },
        { tipo: 'CORRECTIVO', total: correctivos },
        { tipo: 'PREDICTIVO', total: predictivos },
      ],
    });
  } catch (e) { next(e); }
});

export default router;

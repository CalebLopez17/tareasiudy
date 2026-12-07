import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Generador pseudoaleatorio determinista (misma data en cada ejecucion)
let state = 20241207;
function rnd() {
  state = (state * 1664525 + 1013904223) >>> 0;
  return state / 4294967296;
}
function randInt(a, b) {
  return a + Math.floor(rnd() * (b - a + 1));
}
function pick(arr) {
  return arr[Math.floor(rnd() * arr.length)];
}

const tecnicosData = [
  { nombre: 'Carlos Méndez', especialidad: 'Electricidad' },
  { nombre: 'Lucía Ramos', especialidad: 'Mecánica' },
  { nombre: 'Jorge Salas', especialidad: 'Instrumentación' },
  { nombre: 'María Fernanda Ruiz', especialidad: 'Mecánica' },
  { nombre: 'Andrés Torres', especialidad: 'Electricidad' },
  { nombre: 'Paola Herrera', especialidad: 'Instrumentación' },
];

const equiposData = [
  { codigo: 'EQ-001', nombre: 'Bomba centrífuga principal', linea: 'Línea 1', ubicacion: 'Nave A', estado: 'OPERATIVO', fechaInstalacion: new Date('2019-03-12') },
  { codigo: 'EQ-002', nombre: 'Motor eléctrico 75 kW', linea: 'Línea 1', ubicacion: 'Nave A', estado: 'OPERATIVO', fechaInstalacion: new Date('2018-07-22') },
  { codigo: 'EQ-003', nombre: 'Compresor de tornillo', linea: 'Línea 2', ubicacion: 'Nave B', estado: 'EN_MANTENIMIENTO', fechaInstalacion: new Date('2020-01-15') },
  { codigo: 'EQ-004', nombre: 'Tablero eléctrico de distribución', linea: 'Línea 2', ubicacion: 'Cuarto eléctrico', estado: 'OPERATIVO', fechaInstalacion: new Date('2017-11-05') },
  { codigo: 'EQ-005', nombre: 'Válvula de control neumática', linea: 'Línea 3', ubicacion: 'Nave C', estado: 'OPERATIVO', fechaInstalacion: new Date('2021-06-30') },
  { codigo: 'EQ-006', nombre: 'Sensor de presión diferencial', linea: 'Línea 3', ubicacion: 'Nave C', estado: 'OPERATIVO', fechaInstalacion: new Date('2022-02-18') },
  { codigo: 'EQ-007', nombre: 'Reductor de velocidad', linea: 'Línea 1', ubicacion: 'Nave A', estado: 'OPERATIVO', fechaInstalacion: new Date('2019-09-09') },
  { codigo: 'EQ-008', nombre: 'Banda transportadora', linea: 'Línea 2', ubicacion: 'Nave B', estado: 'OPERATIVO', fechaInstalacion: new Date('2020-05-21') },
  { codigo: 'EQ-009', nombre: 'Intercambiador de calor', linea: 'Servicios auxiliares', ubicacion: 'Cuarto de máquinas', estado: 'OPERATIVO', fechaInstalacion: new Date('2016-12-01') },
  { codigo: 'EQ-010', nombre: 'Generador de respaldo', linea: 'Servicios auxiliares', ubicacion: 'Cuarto de máquinas', estado: 'FUERA_SERVICIO', fechaInstalacion: new Date('2015-08-14') },
];

const piezasData = [
  { codigo: 'PZ-001', nombre: 'Rodamiento SKF 6205', stock: 24, costo: 18.5 },
  { codigo: 'PZ-002', nombre: 'Sello mecánico 25 mm', stock: 12, costo: 42.0 },
  { codigo: 'PZ-003', nombre: 'Contactor 3P 40A', stock: 8, costo: 65.0 },
  { codigo: 'PZ-004', nombre: 'Filtro de aire industrial', stock: 30, costo: 22.0 },
  { codigo: 'PZ-005', nombre: 'Aceite hidráulico ISO 68 (L)', stock: 40, costo: 9.0 },
  { codigo: 'PZ-006', nombre: 'Sensor de presión 0-10 bar', stock: 6, costo: 120.0 },
  { codigo: 'PZ-007', nombre: 'Banda trapezoidal B-75', stock: 15, costo: 14.0 },
  { codigo: 'PZ-008', nombre: 'Fusible 63A', stock: 50, costo: 3.5 },
];

const descripciones = {
  PREVENTIVO: [
    'Lubricación y ajuste programado de componentes',
    'Inspección preventiva mensual y limpieza técnica',
    'Cambio de filtros y verificación de parámetros',
    'Alineación y balanceo preventivo',
  ],
  CORRECTIVO: [
    'Falla detectada en operación: reemplazo de componente',
    'Reparación por sobrecalentamiento del equipo',
    'Corrección de fuga en el sistema',
    'Sustitución de pieza dañada por desgaste',
  ],
  PREDICTIVO: [
    'Análisis de vibraciones y termografía',
    'Monitoreo de condición y tendencia',
    'Ensayo de aislamiento eléctrico',
  ],
};

async function main() {
  // Limpieza respetando el orden de dependencias
  await prisma.ordenPieza.deleteMany();
  await prisma.ordenMantenimiento.deleteMany();
  await prisma.pieza.deleteMany();
  await prisma.equipo.deleteMany();
  await prisma.tecnico.deleteMany();

  const tecnicos = [];
  for (const t of tecnicosData) tecnicos.push(await prisma.tecnico.create({ data: t }));

  const equipos = [];
  for (const e of equiposData) equipos.push(await prisma.equipo.create({ data: e }));

  const piezas = [];
  for (const p of piezasData) piezas.push(await prisma.pieza.create({ data: p }));

  const now = new Date();
  const year = now.getFullYear();

  const tipoPesos = [
    ['PREVENTIVO', 55],
    ['CORRECTIVO', 35],
    ['PREDICTIVO', 10],
  ];
  function pickTipo() {
    const r = rnd() * 100;
    let acc = 0;
    for (const [t, w] of tipoPesos) {
      acc += w;
      if (r < acc) return t;
    }
    return 'PREVENTIVO';
  }

  const prioridades = ['BAJA', 'MEDIA', 'MEDIA', 'ALTA', 'ALTA', 'CRITICA'];
  const TOTAL = 84;

  for (let i = 1; i <= TOTAL; i += 1) {
    const tipo = pickTipo();
    const equipo = pick(equipos);
    const tecnico = pick(tecnicos);
    const prioridad = pick(prioridades);

    // Ultimas 14 ordenes: actividad reciente (abiertas / en proceso / espera)
    const reciente = i > TOTAL - 14;
    const daysAgo = reciente ? randInt(0, 12) : randInt(13, 175);
    const solicitud = new Date(
      now.getTime() - daysAgo * 86400000 - randInt(0, 23) * 3600000
    );

    let estado;
    if (reciente) {
      estado = pick(['ABIERTA', 'ABIERTA', 'EN_PROGRESO', 'EN_ESPERA', 'CERRADA']);
    } else if (daysAgo <= 20) {
      estado = pick(['EN_PROGRESO', 'CERRADA', 'EN_ESPERA', 'CERRADA']);
    } else {
      estado = 'CERRADA';
    }

    let fechaInicio = null;
    let fechaCierre = null;
    let horas = 0;
    let costo = 0;

    if (estado === 'EN_PROGRESO') {
      fechaInicio = new Date(solicitud.getTime() + randInt(1, 20) * 3600000);
      if (fechaInicio > now) fechaInicio = new Date(now.getTime() - 3600000);
    }

    if (estado === 'CERRADA') {
      fechaInicio = new Date(solicitud.getTime() + randInt(1, 30) * 3600000);
      if (fechaInicio > now) fechaInicio = new Date(now.getTime() - 2 * 3600000);
      const durH =
        tipo === 'CORRECTIVO' ? randInt(2, 16) : tipo === 'PREVENTIVO' ? randInt(1, 6) : randInt(1, 8);
      fechaCierre = new Date(fechaInicio.getTime() + durH * 3600000);
      if (fechaCierre > now) fechaCierre = new Date(now.getTime() - 3600000);
      if (fechaCierre <= fechaInicio) fechaCierre = new Date(fechaInicio.getTime() + 3600000);
      horas = Math.max(0.5, Math.round(((fechaCierre - fechaInicio) / 3600000) * 10) / 10);
      costo = Math.round(horas * 45 + randInt(0, 300));
    }

    const orden = await prisma.ordenMantenimiento.create({
      data: {
        folio: `OM-${year}-${String(i).padStart(4, '0')}`,
        equipoId: equipo.id,
        tecnicoId: tecnico.id,
        tipo,
        prioridad,
        estado,
        descripcion: pick(descripciones[tipo]),
        fechaSolicitud: solicitud,
        fechaInicio,
        fechaCierre,
        costo,
        horasTrabajo: horas,
      },
    });

    // Piezas asociadas en correctivos cerrados
    if (tipo === 'CORRECTIVO' && estado === 'CERRADA' && rnd() < 0.7) {
      const n = randInt(1, 2);
      for (let j = 0; j < n; j += 1) {
        const pieza = pick(piezas);
        await prisma.ordenPieza.create({
          data: { ordenId: orden.id, piezaId: pieza.id, cantidad: randInt(1, 3) },
        });
      }
    }
  }

  const totalOrdenes = await prisma.ordenMantenimiento.count();
  console.log(`Seed completado: ${tecnicos.length} tecnicos, ${equipos.length} equipos, ${piezas.length} piezas, ${totalOrdenes} ordenes.`);
}

main()
  .catch((e) => {
    console.error('Error en el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

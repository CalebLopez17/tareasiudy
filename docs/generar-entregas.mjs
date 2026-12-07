import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docs = path.join(root, 'docs');

function existe(p) {
  try { return fs.existsSync(p); } catch { return false; }
}

function encontrar(candidatos, comando) {
  for (const c of candidatos) if (existe(c)) return c;
  return comando;
}

const pandoc = encontrar(
  [
    path.join(process.env.LOCALAPPDATA || '', 'Pandoc', 'pandoc.exe'),
    'C:\\Program Files\\Pandoc\\pandoc.exe',
  ],
  'pandoc'
);

const edge = encontrar(
  [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ],
  null
);

function fileUrl(p) {
  return 'file:///' + path.resolve(root, p).replace(/\\/g, '/');
}

const FIGURAS_BASE = `
![Figura 1. Panel de control con los indicadores clave de mantenimiento y gráficas de distribución.](img/captura-dashboard.jpg){width=16cm}

![Figura 2. Módulo de órdenes de mantenimiento con filtros, tipos, prioridades y acciones de cambio de estado.](img/captura-ordenes.jpg){width=16cm}

![Figura 3. Catálogo de equipos bajo mantenimiento en WEC WCF.](img/captura-equipos.jpg){width=16cm}

![Figura 4. Técnicos de mantenimiento y su carga de trabajo.](img/captura-tecnicos.jpg){width=16cm}
`;

const FIGURA_SIM = `
![Figura 5. Simulador de escenarios: comparación entre operación reactiva y programa preventivo.](img/captura-simulador.jpg){width=14cm}
`;

const FIGURAS_CIERRE = `
![{N}. Diagrama de Gantt del proyecto (planificación de seis fases).](img/diagrama-gantt.jpg){width=16cm}

![{N}. Diagrama entidad-relación de la base de datos.](img/diagrama-er.jpg){width=16cm}
`;

function generarEntrega({ slug, src, datosFile, outDir, title }) {
  const cuerpo = fs.readFileSync(path.join(root, src), 'utf8').replace(/^#\s+.*\r?\n/, '');
  const datos = JSON.parse(fs.readFileSync(path.join(docs, datosFile), 'utf8'));

  const esGrupoValido = datos.grupo && !/no aplica/i.test(datos.grupo);
  const institucion = [datos.universidad, datos.carrera, esGrupoValido ? `Grupo: ${datos.grupo}` : null]
    .filter(Boolean)
    .join(' · ');
  const lineaFecha = [institucion, `Materia: ${datos.materia}`, `Docente: ${datos.docente}`, datos.fecha]
    .filter(Boolean)
    .join(' · ');

  const yaml = `---
title: "${title}"
subtitle: "Informe final del proyecto. Área de Mantenimiento (TLM), WEC WCF"
author: "${datos.nombre}, matrícula ${datos.matricula}"
date: "${lineaFecha}"
lang: es
---
`;

  const conSimulador = slug === 'simulacion';
  const nGantt = conSimulador ? 6 : 5;
  const nEr = conSimulador ? 7 : 6;
  const intro = conSimulador
    ? 'Las siguientes capturas corresponden al sistema implementado y ejecutándose localmente. La aplicación permite registrar órdenes de mantenimiento, consultar indicadores clave y simular el efecto de un programa preventivo sobre el consumo eléctrico, las emisiones y el costo anual.'
    : 'Las siguientes capturas corresponden al sistema implementado y ejecutándose localmente. La aplicación permite registrar órdenes de mantenimiento, asignar técnicos, dar seguimiento al estado y consultar indicadores clave (MTTR, MTBF, porcentaje de mantenimiento preventivo y costos).';

  const anexo = `

# Anexo A. Evidencias del sistema en funcionamiento

${intro}

${FIGURAS_BASE}${conSimulador ? FIGURA_SIM : ''}${FIGURAS_CIERRE.replace('{N}', String(nGantt)).replace('{N}', String(nEr))}
`;

  const mdPath = path.join(docs, `_informe-${slug}.md`);
  const htmlPath = path.join(docs, `_informe-${slug}.html`);
  fs.writeFileSync(mdPath, `${yaml}\n${cuerpo}\n${anexo}`, 'utf8');

  fs.mkdirSync(path.join(docs, outDir), { recursive: true });

  execFileSync(pandoc, [
    path.relative(root, mdPath),
    '-o', path.join('docs', outDir, `informe-${slug}.docx`),
    '--toc', '--toc-depth=3', '--resource-path=docs',
  ], { stdio: 'inherit', cwd: root });

  execFileSync(pandoc, [
    path.relative(root, mdPath),
    '-o', path.relative(root, htmlPath),
    '--standalone', '--toc', '--toc-depth=3', '--css=informe.css', '--resource-path=docs',
  ], { stdio: 'inherit', cwd: root });

  if (edge) {
    execFileSync(edge, [
      '--headless=new', '--disable-gpu', '--no-first-run', '--no-pdf-header-footer',
      `--print-to-pdf=${path.join(root, 'docs', outDir, `informe-${slug}.pdf`)}`,
      fileUrl(htmlPath),
    ], { stdio: 'ignore', cwd: root });
  }

  fs.rmSync(mdPath, { force: true });
  fs.rmSync(htmlPath, { force: true });
  console.log(`Generado docs/${outDir}/informe-${slug}.pdf y .docx`);
}

generarEntrega({
  slug: 'ia',
  src: 'PROYECTO_IA_I.md',
  datosFile: 'datos-ia.json',
  outDir: 'entrega-ia',
  title: 'Sistema de Gestión y Optimización de Procesos de Mantenimiento para WEC WCF',
});

generarEntrega({
  slug: 'simulacion',
  src: 'PROYECTO_SIMULACION.md',
  datosFile: 'datos-simulacion.json',
  outDir: 'entrega-simulacion',
  title: 'Simulador de Gestión de Mantenimiento para Reducir el Consumo Energético en WEC WCF',
});

if (!edge) {
  console.warn('No se encontro Edge/Chrome: los PDF no se generaron, solo DOCX.');
}

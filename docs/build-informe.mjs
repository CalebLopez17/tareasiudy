import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docs = path.join(root, 'docs');

const original = fs.readFileSync(path.join(root, 'PROYECTO_COMPLETO_ESTRUCTURADO.md'), 'utf8');
// Quitar el H1 inicial para evitar duplicar el titulo de portada
const cuerpo = original.replace(/^#\s+.*\r?\n/, '');

// Datos de portada configurables por el estudiante
let datos = {
  nombre: '[Tu Nombre Completo]',
  matricula: '[Tu matrícula]',
  materia: '[Materia]',
  docente: '[Nombre del docente]',
  fecha: 'Diciembre de 2026',
  universidad: '',
  carrera: '',
  grupo: '',
};
const archivoDatos = path.join(docs, 'datos-personales.json');
if (fs.existsSync(archivoDatos)) {
  datos = { ...datos, ...JSON.parse(fs.readFileSync(archivoDatos, 'utf8')) };
}

const esGrupoValido = datos.grupo && !/no aplica/i.test(datos.grupo);
const institucion = [datos.universidad, datos.carrera, esGrupoValido ? `Grupo: ${datos.grupo}` : null]
  .filter(Boolean)
  .join(' · ');
const lineaFecha = [institucion, `Materia: ${datos.materia}`, `Docente: ${datos.docente}`, datos.fecha]
  .filter(Boolean)
  .join(' · ');

const yaml = `---
title: "Simulador de Gestión de Mantenimiento para Reducir el Consumo Energético en WEC WCF"
subtitle: "Informe final del proyecto. Área de Mantenimiento (TLM), WEC WCF"
author: "${datos.nombre}, matrícula ${datos.matricula}"
date: "${lineaFecha}"
lang: es
---
`;

const anexo = `

# Anexo A. Evidencias del sistema en funcionamiento

Las siguientes capturas corresponden al sistema implementado y ejecutándose localmente. La aplicación permite registrar órdenes de mantenimiento, asignar técnicos, dar seguimiento al estado, consultar indicadores clave (MTTR, MTBF, porcentaje de mantenimiento preventivo y costos) y simular el efecto de un programa preventivo sobre el consumo eléctrico, las emisiones y el costo anual.

![Figura 1. Panel de control con los indicadores clave de mantenimiento y gráficas de distribución.](img/captura-dashboard.jpg){width=16cm}

![Figura 2. Módulo de órdenes de mantenimiento con filtros, tipos, prioridades y acciones de cambio de estado.](img/captura-ordenes.jpg){width=16cm}

![Figura 3. Catálogo de equipos bajo mantenimiento en WEC WCF.](img/captura-equipos.jpg){width=16cm}

![Figura 4. Técnicos de mantenimiento y su carga de trabajo.](img/captura-tecnicos.jpg){width=16cm}

![Figura 5. Simulador de escenarios: comparación entre operación reactiva y programa preventivo.](img/captura-simulador.jpg){width=14cm}

![Figura 6. Diagrama de Gantt del proyecto (planificación de seis fases).](img/diagrama-gantt.jpg){width=16cm}

![Figura 7. Diagrama entidad-relación de la base de datos.](img/diagrama-er.jpg){width=16cm}
`;

const salida = `${yaml}\n${cuerpo}\n${anexo}`;
fs.writeFileSync(path.join(docs, 'informe-final.md'), salida, 'utf8');
console.log('Generado docs/informe-final.md');

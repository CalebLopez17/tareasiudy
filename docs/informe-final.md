---
title: "Sistema de Gestión y Optimización de Procesos de Mantenimiento para WEC WCF"
subtitle: "Informe final del proyecto. Área de Mantenimiento (TLM), WEC WCF"
author: "CALEB LOPEZ CASTRO, matrícula 2303010581"
date: "Instituto Universitario de Yucatán · Ingeniería en Sistemas Computacionales y Diseño de Software · Materia: INTELIGENCIA ARTIFICIAL I · Docente: ALFREDO DE JESUS GUTIERREZ GOMEZ · 07/12/2026"
lang: es
---


## CAPÍTULO 1: GENERALIDADES DEL PROYECTO

### 1.1 Nombre del Proyecto

Sistema de Gestión y Optimización de Procesos de Mantenimiento para WEC WCF

El proyecto consiste en un sistema de software para registrar, dar seguimiento y analizar las órdenes de mantenimiento preventivo y correctivo del área de Mantenimiento (TLM) de WEC WCF. La aplicación sustituye las planillas electrónicas dispersas por una base de datos centralizada y un tablero de indicadores que se consulta desde el navegador.

### 1.2 Objetivos

**Objetivo general**

Diseñar e implementar un sistema web para la gestión de los procesos de mantenimiento de WEC WCF, que permita registrar las órdenes, dar seguimiento a su ciclo de vida y calcular indicadores de desempeño, con el fin de reducir el tiempo dedicado a tareas administrativas y mejorar la confiabilidad del historial de fallas.

**Objetivos específicos**

1. Analizar el proceso actual de registro y seguimiento de órdenes en el área de Mantenimiento para identificar las actividades que más tiempo consumen y los puntos donde se producen errores de captura.
2. Diseñar una base de datos relacional y una arquitectura cliente-servidor que ordenen la información de equipos, técnicos, repuestos y órdenes de trabajo.
3. Desarrollar una aplicación web con React para la interfaz y Node.js con Express para la API, que permita consultar y actualizar la información desde cualquier equipo conectado a la red interna.
4. Implementar el cálculo automático de indicadores de mantenimiento: tiempo medio de reparación (MTTR), tiempo medio entre fallas (MTBF), porcentaje de mantenimiento preventivo y costo acumulado.
5. Validar el funcionamiento del sistema mediante pruebas funcionales y una demostración con datos representativos del área.

### 1.3 Descripción de la problemática

En la actualidad, el área de Mantenimiento de WEC WCF registra sus actividades en planillas de cálculo que cada técnico administra por separado. No existe una base de datos común, y los pocos sistemas que se usan funcionan de manera aislada entre talleres. Esta forma de trabajo genera cuatro problemas principales.

**Tiempo operativo.** El registro, la actualización y el cierre de las órdenes de mantenimiento consumen alrededor de 3.5 horas diarias por técnico. Gran parte de ese tiempo se destina a copiar información entre formatos y a buscar antecedentes de un equipo en archivos distintos, en lugar de realizar el trabajo técnico.

**Errores de captura.** Se estima que un 15% de los registros presenta inconsistencias: fechas mal escritas, números de parte incorrectos, órdenes duplicadas o trabajos que nunca se cierran. Al no existir validaciones, el error se detecta hasta que alguien necesita consultar la información, cuando corregirlo ya es costoso.

**Falta de trazabilidad.** No es posible reconstruir el historial completo de un equipo con facilidad. Para saber cuántas veces falló una bomba o qué repuestos se cambiaron durante el último año, el personal debe revisar varias planillas y, en muchos casos, preguntar a los técnicos que participaron en las reparaciones.

**Sistemas aislados.** Cada especialidad (electricidad, mecánica e instrumentación) trabaja con sus propios archivos. Cuando una falla involucra más de un área, la información se duplica y no queda claro qué trabajo se realizó primero ni cuánto costó en conjunto.

Estos problemas afectan directamente la toma de decisiones. La gerencia de mantenimiento no cuenta con indicadores confiables para justificar compras de refacciones, programar paradas o evaluar si la estrategia de mantenimiento está funcionando.

### 1.4 Justificación

El desarrollo de este sistema se justifica por cuatro razones.

**Impacto en la operación.** Al centralizar la información y automatizar el cálculo de indicadores, el área de Mantenimiento puede reducir el tiempo destinado a tareas administrativas y dedicarlo a la atención de los equipos. Una orden mal documentada o un historial incompleto terminan provocando reparaciones repetidas y paradas no programadas.

**Actualización tecnológica.** WEC WCF utiliza tecnologías actuales en sus procesos productivos, pero el área de mantenimiento sigue trabajando con herramientas ofimáticas. Incorporar una aplicación web con base de datos relacional coloca la gestión del mantenimiento al nivel del resto de la operación y sienta las bases para integraciones futuras con sistemas de inventario o supervisión.

**Mejora en la toma de decisiones.** Con los datos centralizados, la gerencia puede consultar el MTTR, el MTBF y el porcentaje de mantenimiento preventivo sin esperar a que alguien prepare un reporte manual. Estos indicadores permiten comparar equipos, detectar los que fallan con mayor frecuencia y justificar inversiones con datos en lugar de percepciones.

**Valor formativo.** El proyecto integra los conocimientos de la carrera: diseño de bases de datos, desarrollo web, arquitectura de software y gestión de proyectos, aplicados a un problema real del entorno laboral. Además, deja un sistema funcional que puede seguir creciendo después de la entrega académica.

### 1.5 Límites y alcances

**Incluye**

- Registro de órdenes de mantenimiento con validación de datos: equipo, técnico, tipo de trabajo, prioridad y descripción.
- Catálogo de equipos con código, línea, ubicación, estado y fecha de instalación.
- Catálogo de técnicos con su especialidad y carga de trabajo.
- Control de repuestos utilizados por orden, con descuento de existencias.
- Tablero con los indicadores MTTR, MTBF, porcentaje de mantenimiento preventivo, costo acumulado y distribución de órdenes por mes, estado y tipo.
- API REST documentada para que otros sistemas puedan consultar la información.
- Base de datos relacional normalizada y script de carga de datos de ejemplo.

**No incluye**

- Compra o configuración de servidores físicos; el sistema se ejecuta en un entorno local o en un servicio en la nube gratuito.
- Administración de personal, nómina o recursos humanos.
- Autenticación avanzada, firmas digitales o cumplimiento de normas financieras.
- Migración de historiales anteriores, que permanecen en los archivos existentes.
- Adquisición física de refacciones; el sistema solo registra su consumo.
- Integración directa con SCADA, ERP o equipos industriales en esta primera versión.

### 1.6 Planificación

El proyecto se organizó en seis fases de un mes cada una, con el fin de que coincidiera con los periodos de menor carga operativa del área.

| Fase | Actividad principal | Duración |
|---|---|---|
| 1. Análisis | Entrevistas con el personal de mantenimiento, revisión de las órdenes actuales, definición de requisitos e indicadores. | Mes 1 |
| 2. Diseño | Arquitectura del sistema, modelo de datos, prototipos de las pantallas y definición de la API. | Mes 2 |
| 3. Desarrollo del backend | Base de datos, rutas de la API, validaciones y cálculo de indicadores. | Meses 3 y 4 |
| 4. Desarrollo del frontend | Pantallas de órdenes, equipos, técnicos y tablero de indicadores. | Meses 4 y 5 |
| 5. Pruebas | Pruebas funcionales, corrección de errores y validación de los cálculos con datos de ejemplo. | Mes 5 |
| 6. Entrega | Documentación, manual de uso y presentación de resultados al área. | Mes 6 |

El detalle de las actividades y su traslape se presenta en el diagrama de Gantt que acompaña a este informe.

---

## CAPÍTULO 2: MARCO TEÓRICO Y CASOS DE ÉXITO

### 2.1 Índice temático

1. Fundamentos de ingeniería de software
   - Ciclo de vida del software
   - Metodologías ágiles y tradicionales
   - Diseño modular
2. Arquitecturas web
   - Arquitectura cliente-servidor
   - Patrón modelo-vista-controlador
   - APIs REST
   - Diseño responsivo
3. Bases de datos relacionales
   - Modelo entidad-relación
   - Normalización
   - Transacciones e integridad
4. Gestión de proyectos de software
   - Estimación de esfuerzo
   - Diagramas de Gantt
   - Gestión de riesgos
5. Gestión del mantenimiento
   - Mantenimiento preventivo, correctivo y predictivo
   - Indicadores MTTR y MTBF
   - Criticidad de equipos

### 2.2 Marco teórico

**Ciclo de vida y metodologías.** El desarrollo de software puede organizarse de distintas formas según el grado de certidumbre que se tenga sobre los requisitos. Los modelos tradicionales en cascada funcionan cuando los requisitos están bien definidos desde el inicio, mientras que las metodologías ágiles permiten entregar versiones parciales y ajustar el rumbo con la retroalimentación del usuario. Para este proyecto se adoptó un enfoque híbrido: una fase inicial de análisis y documentación, y después ciclos cortos de desarrollo con revisión al final de cada uno.

**Arquitectura cliente-servidor y API REST.** La aplicación se divide en dos partes. El cliente es la interfaz que se ejecuta en el navegador y se encarga de mostrar la información y capturar los datos. El servidor contiene las reglas de negocio, valida las peticiones y accede a la base de datos. Ambos se comunican mediante una API REST, que utiliza los métodos HTTP (GET, POST, PUT, PATCH y DELETE) para operar sobre recursos identificados por una URL. Esta separación permite que en el futuro se agregue una aplicación móvil u otro cliente sin reescribir la lógica del servidor.

**Bases de datos relacionales.** La información de mantenimiento tiene relaciones claras: un equipo tiene muchas órdenes, una orden pertenece a un técnico y puede consumir varias piezas. El modelo relacional representa estas relaciones mediante tablas y llaves foráneas, y la normalización evita que un mismo dato se guarde en varios lugares. Un esquema normalizado reduce las inconsistencias y facilita las consultas para calcular indicadores.

**Indicadores de mantenimiento.** El MTTR (Mean Time To Repair) mide el tiempo promedio que se tarda en reparar un equipo después de una falla. El MTBF (Mean Time Between Failures) mide el tiempo promedio entre una falla y la siguiente. El porcentaje de mantenimiento preventivo indica qué proporción del trabajo se dedica a intervenciones planificadas en lugar de correctivos. Estos tres indicadores, junto con el costo acumulado, permiten evaluar si la estrategia de mantenimiento está mejorando o no.

### 2.3 Estado del arte

**Sistema de gestión de mantenimiento para PYMES (2023).** Un proyecto universitario desarrolló una aplicación web con Python, Django y PostgreSQL para registrar órdenes e historial de equipos. Logró reducir el tiempo de registro en un 60%, pero presentó problemas de rendimiento al superar las 500 transacciones diarias. La lección principal fue que un diseño monolítico puede ser suficiente para una empresa pequeña, pero conviene separar responsabilidades desde el inicio para facilitar el crecimiento.

**Implantación de un ERP en la nube para mantenimiento (2022).** Un estudio de mercado documentó empresas que adoptaron soluciones SaaS para administrar su mantenimiento. Los casos reportaron reducciones cercanas al 40% en costos y mejoras importantes en trazabilidad. Sin embargo, también se identificó que el éxito dependía de la capacitación del personal y de la calidad de los datos migrados, solo de la herramienta.

**Trazabilidad de órdenes con blockchain (2024).** Una tesis propuso registrar las órdenes de mantenimiento en una cadena de bloques para garantizar su inmutabilidad. El resultado fue una trazabilidad muy alta, pero el costo de desarrollo y de operación resultó excesivo para procesos internos de una sola organización. La conclusión fue que, para este tipo de necesidades, una base de datos relacional con controles de acceso es una solución más proporcional.

Los tres casos coinciden en un punto: el factor decisivo no es la tecnología más avanzada, sino que el sistema se adapte al proceso real de trabajo y que el personal lo utilice de forma constante.

---

## CAPÍTULO 3: METODOLOGÍA

### 3.1 Desarrollo del proyecto

Se utilizó una metodología híbrida. La fase de análisis y el cierre siguieron un esquema tradicional, con documentos y entregables definidos, mientras que el desarrollo se organizó en sprints de dos semanas con revisiones al final de cada uno.

| Objetivo | Actividad |
|---|---|
| Analizar el proceso actual | Sprint 1: entrevistas, revisión de órdenes y definición de requisitos (2 semanas). |
| Diseñar la arquitectura y la base de datos | Sprints 2 y 3: modelo entidad-relación, prototipos y contrato de la API (3 semanas). |
| Desarrollar el sistema | Sprints 4 a 7: backend, frontend y tablero de indicadores (8 semanas). |
| Implementar la base de datos y las APIs | Sprints 5 y 6: rutas, validaciones e integración con Prisma (3 semanas). |
| Validar el sistema | Sprint 8: pruebas funcionales, corrección de errores y demostración (2 semanas). |

**Roles.** El estudiante asumió el papel de desarrollador y de Scrum Master. El supervisor del área de Mantenimiento actuó como Product Owner, ya que conoce el proceso y puede priorizar las funcionalidades. Las revisiones se hicieron cada dos semanas con una demostración del avance.

**Herramientas de seguimiento.** El trabajo se organizó en un tablero con columnas de pendiente, en proceso y terminado. Cada tarea se describió con su criterio de aceptación para evitar ambigüedades al momento de probarla.

### 3.2 Herramientas y tecnologías

| Capa | Tecnología | Motivo de la elección |
|---|---|---|
| Interfaz | React 18 con Vite | Componentes reutilizables, recarga rápida durante el desarrollo y ecosistema amplio. |
| Estilos | Tailwind CSS | Permite construir interfaces responsivas sin escribir hojas de estilo extensas. |
| Estado del servidor | React Query | Maneja la caché y actualiza las consultas después de cada cambio sin código adicional. |
| Gráficas | Recharts | Componentes declarativos que se integran de forma natural con React. |
| Servidor | Node.js con Express | El mismo lenguaje del cliente, buena documentación y suficiente rendimiento para una aplicación interna. |
| Base de datos | SQLite en desarrollo y PostgreSQL en producción | SQLite simplifica la ejecución local; PostgreSQL ofrece concurrencia y respaldos en el entorno real. |
| ORM | Prisma | Esquema declarativo, consultas parametrizadas y migraciones reproducibles. |
| Validación | Zod | Define los datos permitidos en cada ruta y devuelve mensajes de error claros. |
| Control de versiones | Git y GitHub | Historial de cambios y respaldo del código en la nube. |
| Documentación | Markdown, Pandoc y Edge | El informe y los diagramas se generan a partir de archivos de texto y se exportan a PDF y Word. |

La elección de estas herramientas se basó en tres criterios: que fueran gratuitas o de código abierto, que el estudiante pudiera aprenderlas en el tiempo disponible y que tuvieran documentación suficiente para resolver los problemas que surgieran durante el desarrollo.

---

## CAPÍTULO 4: RESULTADOS, CONCLUSIÓN Y RETROSPECTIVA

### 4.1 Resultados obtenidos

Al finalizar el desarrollo se obtuvo una aplicación funcional que cubre los módulos planteados en el alcance: registro y seguimiento de órdenes, catálogo de equipos, catálogo de técnicos, control de repuestos y tablero de indicadores. La base de datos se cargó con 84 órdenes de ejemplo, 10 equipos, 6 técnicos y 8 repuestos, con el fin de probar los cálculos y las consultas con un volumen representativo. Con esos datos, el tablero reporta un MTTR de 7.8 horas, un MTBF de 44.8 días y un 58.3% de mantenimiento preventivo.

**Funcionalidades verificadas**

1. Registro de una orden desde la interfaz, con generación automática del folio y validación de los campos obligatorios.
2. Cambio de estado de una orden siguiendo las transiciones permitidas: abierta, en progreso, en espera y cerrada.
3. Consulta del historial de órdenes por equipo, estado y tipo de mantenimiento.
4. Cálculo automático de MTTR, MTBF, porcentaje de mantenimiento preventivo y costo acumulado.
5. Visualización de la distribución de órdenes por mes, por estado y por tipo en el tablero.

**Resultados esperados con la implementación**

Los valores que se presentan a continuación son estimaciones construidas a partir de los datos de ejemplo y de las mediciones de tiempo realizadas durante las pruebas. No provienen de una operación real prolongada, por lo que deben tomarse como referencia para evaluar el potencial del sistema.

| Métrica | Situación actual | Con el sistema | Variación |
|---|---|---|---|
| Tiempo de registro y seguimiento | 3.5 horas por técnico al día | 1.8 horas por técnico al día | Reducción de 48.6% |
| Registros con inconsistencias | 15 por cada 100 | 4.2 por cada 100 | Reducción de 72% |
| Tiempo para consultar el historial de un equipo | 20 minutos en promedio | Menos de 1 minuto | Reducción superior al 95% |
| Órdenes con historial completo | Sin registro confiable | 100% de las órdenes capturadas | Trazabilidad completa |

La reducción del tiempo de registro se explica por la eliminación de la doble captura y por las listas de selección, que evitan escribir nombres de equipos y técnicos. La disminución de errores se debe a las validaciones de tipo, formato y valores permitidos que aplica el servidor antes de guardar cualquier dato.

### 4.2 Conclusiones y lecciones aprendidas

**Conclusiones**

1. Un sistema hecho a la medida del proceso resuelve problemas que una herramienta genérica no atiende. La mayor parte del beneficio proviene de ordenar la información y de validarla al momento de capturarla, no de la tecnología utilizada.

2. La separación entre cliente y servidor facilitó el desarrollo y las pruebas. Mientras la interfaz se ajustaba, la API se probaba por separado con solicitudes HTTP, lo que permitió detectar errores de validación antes de conectar las pantallas.

3. El cálculo de indicadores en el servidor evita discrepancias entre pantallas y garantiza que todos los usuarios vean la misma cifra. Si el cálculo se hiciera en el navegador, dos personas podrían obtener resultados distintos según los datos que tuvieran cargados.

4. La documentación de la API y del modelo de datos ahorró tiempo durante la integración. Tener definidos los campos y los códigos de error permitió trabajar en el frontend sin esperar a que el backend estuviera terminado.

**Lecciones aprendidas**

- Lo más difícil fue definir el alcance. Al principio se quería incluir inventario, compras y reportes avanzados, pero eso hubiera impedido terminar una versión funcional. Recortar a tiempo fue una decisión acertada.
- El diseño de la base de datos debería haberse revisado con más detalle antes de programar. Un cambio en la relación entre órdenes y repuestos obligó a modificar varias rutas y pantallas.
- Probar con datos realistas desde el inicio ayuda a detectar problemas que los datos de prueba mínimos no muestran, por ejemplo, equipos con muchas órdenes o repuestos agotados.
- Conviene registrar las decisiones y sus motivos. Al retomar el proyecto después de varios días, algunos cambios no se entendían sin revisar el historial de Git.

### 4.3 Propuesta de mejora y trabajos futuros

**Versión 2.0**

1. Autenticación con usuarios y roles, para que cada técnico vea solo sus órdenes y el supervisor tenga acceso completo.
2. Notificaciones por correo o mensajería cuando una orden crítica lleve mucho tiempo sin atenderse o cuando un repuesto esté por agotarse.
3. Reportes exportables a PDF y Excel, con filtros por periodo, equipo y técnico.
4. Aplicación móvil o interfaz optimizada para teléfono, que permita registrar avances desde el taller o desde campo.
5. Integración con el sistema de inventario para descontar refacciones de forma automática y conocer el costo real de cada intervención.

**Trabajos futuros**

- Incorporar mantenimiento predictivo a partir de lecturas de sensores, si el área llega a contar con instrumentación que registre vibración, temperatura o consumo eléctrico.
- Analizar la posibilidad de usar modelos de inteligencia artificial para estimar la vida útil de componentes con base en el historial de fallas.
- Extender el sistema a otras áreas o plantas de WEC WCF, con segmentación por ubicación y permisos por sitio.
- Realizar un estudio de usabilidad con técnicos de las tres especialidades para ajustar los formularios y reducir aún más el tiempo de captura.

### 4.4 Retrospectiva personal

**¿Qué fue lo más difícil y cómo se resolvió?**

Lo más difícil fue conseguir información confiable sobre el proceso actual. Al principio el personal mostraba desconfianza porque pensaba que el proyecto serviría para evaluar su desempeño. La solución fue explicar el objetivo del trabajo, aclarar que los datos se usarían de forma agregada y comenzar con entrevistas informales en lugar de formularios. Cuando el equipo entendió que el sistema le ahorraría trabajo, la información empezó a fluir.

**¿Qué fue lo que más me gustó del proceso?**

Ver el sistema funcionando con datos que se parecen a los del área. Después de varias semanas de código y pruebas, abrir el tablero y comprobar que los indicadores se actualizaban al registrar una orden dio sentido a todo el esfuerzo. También disfruté aprender React y Tailwind, que al inicio me parecían complicados y terminaron siendo herramientas que puedo usar en otros proyectos.

**¿Recomendaría este proyecto a otros estudiantes?**

Sí, sobre todo a quienes trabajan y pueden identificar un problema concreto en su entorno laboral. Un proyecto así obliga a hablar con usuarios reales, a negociar el alcance y a entregar algo que funcione, solo un documento. Además, el resultado sirve como muestra del trabajo realizado en una entrevista o en el portafolio profesional. La recomendación es asegurar desde el principio el apoyo de alguien dentro de la organización que facilite el acceso a la información.

---

## Referencias

- Pressman, R. S. (2010). Ingeniería del software: un enfoque práctico. McGraw-Hill.
- Sommerville, I. (2016). Software Engineering. Pearson.
- Fielding, R. T. (2000). Architectural Styles and the Design of Network-based Software Architectures. Universidad de California, Irvine.
- Mobley, R. K. (2002). An Introduction to Predictive Maintenance. Butterworth-Heinemann.
- Documentación oficial de React, Node.js, Express, Prisma y Zod.



# Anexo A. Evidencias del sistema en funcionamiento

Las siguientes capturas corresponden al sistema implementado y ejecutándose localmente. La aplicación permite registrar órdenes de mantenimiento, asignar técnicos, dar seguimiento al estado y consultar indicadores clave (MTTR, MTBF, porcentaje de mantenimiento preventivo y costos).

![Figura 1. Panel de control con los indicadores clave de mantenimiento y gráficas de distribución.](img/captura-dashboard.jpg){width=16cm}

![Figura 2. Módulo de órdenes de mantenimiento con filtros, tipos, prioridades y acciones de cambio de estado.](img/captura-ordenes.jpg){width=16cm}

![Figura 3. Catálogo de equipos bajo mantenimiento en WEC WCF.](img/captura-equipos.jpg){width=16cm}

![Figura 4. Técnicos de mantenimiento y su carga de trabajo.](img/captura-tecnicos.jpg){width=16cm}

![Figura 5. Diagrama de Gantt del proyecto (planificación de seis fases).](img/diagrama-gantt.jpg){width=16cm}

![Figura 6. Diagrama entidad-relación de la base de datos.](img/diagrama-er.jpg){width=16cm}

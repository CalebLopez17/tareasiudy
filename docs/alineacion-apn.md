# Alineación con Problemas de Atención Nacional (APN)

**Proyecto:** Sistema de Gestión y Optimización de Procesos de Mantenimiento para WEC WCF
**Área:** Mantenimiento (TLM)
**Documento:** Justificación de pertinencia pública — versión 1.0

---

## 1. Resumen ejecutivo

El proyecto consiste en un sistema web para planificar, registrar y analizar el mantenimiento de equipos
industriales. Aunque su implementación inicial se circunscribe a WEC WCF, el problema que aborda —la gestión
deficiente del mantenimiento de activos productivos— trasciende el ámbito de una sola organización y se
relaciona con prioridades de interés nacional: el uso eficiente de la energía, la continuidad de la
operación de infraestructura y la modernización tecnológica de la industria.

Este documento identifica tres Problemas de Atención Nacional (APN) candidatos, explica el vínculo causal
entre la gestión del mantenimiento y cada uno de ellos, y propone indicadores para medir la contribución
del sistema. Se aclara que el software, por sí solo, no resuelve un problema nacional: es una herramienta
de gestión que habilita mejores decisiones cuando se acompaña de políticas, capacitación y datos confiables.

---

## 2. Marco conceptual de los APN

Se entiende por **Problema de Atención Nacional (APN)** aquella situación de carácter estructural que afecta
a una parte significativa de la población o del aparato productivo, que requiere atención coordinada entre
actores públicos y privados, y cuya resolución produce beneficios sociales y económicos medibles.

Un APN reúne, en general, cuatro atributos:

| Atributo | Descripción |
|---|---|
| **Relevancia** | Afecta a un sector estratégico o a un bien público. |
| **Magnitud** | Su impacto es amplio, persistente y verificable. |
| **Acción intersectorial** | Requiere articulación entre Estado, empresa y academia. |
| **Medibilidad** | Puede expresarse mediante indicadores de línea base y metas. |

El proyecto se posiciona como una **contribución indirecta** a estos problemas: no sustituye la política
pública, pero mejora la capacidad de las organizaciones para gestionar sus activos con información
oportuna y trazable.

---

## 3. Vínculo entre mantenimiento industrial y los APN

El mantenimiento no suele aparecer en la agenda pública como un tema prioritario, aunque condiciona
directamente tres dimensiones de interés nacional:

### 3.1 Eficiencia energética

Un equipo desalineado, con lubricación deficiente, fugas o componentes desgastados consume más energía para
producir el mismo resultado. El mantenimiento preventivo y predictivo permite:

- Detectar degradaciones antes de que se conviertan en fallas.
- Mantener los equipos dentro de sus parámetros de diseño.
- Reducir reprocesos, arranques innecesarios y paradas que desperdician energía.

La gestión sistemática de órdenes e historiales hace visible qué equipos concentran fallas y consumo
anómalo, lo que habilita decisiones de reemplazo o intervención con criterio técnico.

### 3.2 Continuidad operativa

Las fallas no planificadas interrumpen la producción, afectan la cadena de suministro y, en infraestructura
crítica, comprometen servicios esenciales. Un sistema que registra órdenes, prioriza por criticidad y mide
MTTR y MTBF permite:

- Reducir el tiempo medio de reparación.
- Aumentar el intervalo entre fallas.
- Identificar equipos crónicos y justificar inversiones de renovación.

### 3.3 Infraestructura y ciclo de vida de los activos

La infraestructura industrial y de servicios tiene una vida útil que depende de su operación y
mantenimiento. La ausencia de historial impide planificar reposiciones, auditar intervenciones y estimar
costos de ciclo de vida. La trazabilidad digital constituye la base para una gestión de activos madura.

---

## 4. APN candidatos

### APN-1: Eficiencia energética y descarbonización del aparato productivo

**Formulación del problema.** El sector industrial presenta consumos energéticos elevados y una parte
significativa de ellos se atribuye a equipos que operan por debajo de su eficiencia óptima debido a
mantenimiento insuficiente o no planificado.

**Vínculo con el proyecto.** El sistema permite registrar el tipo de mantenimiento, las horas de trabajo y
los costos por equipo. Con esa información es posible:

| Función del sistema | Contribución a la eficiencia energética |
|---|---|
| Clasificación por tipo (`PREVENTIVO`, `CORRECTIVO`, `PREDICTIVO`) | Evidencia el equilibrio entre mantenimiento reactivo y proactivo. |
| Historial por equipo | Identifica activos con fallas recurrentes y posible sobreconsumo. |
| Indicador `porcentajePreventivo` | Mide el avance hacia una gestión que previene fallas en lugar de repararlas. |
| Registro de costos | Permite comparar el costo de mantener versus el costo de la ineficiencia. |

**Indicadores de contribución**

| Indicador | Unidad | Meta ilustrativa |
|---|---|---|
| Proporción de mantenimiento preventivo | % | Incremento sostenido respecto de la línea base. |
| Consumo energético por unidad producida en equipos intervenidos | kWh/unidad | Reducción verificable tras la implementación. |
| Fallas asociadas a desgaste evitable | N.º por periodo | Disminución respecto de la línea base. |

**Condición de éxito:** disponer de medición energética por equipo o por línea. Sin esa medición, el sistema
mejora la gestión, pero no puede atribuirse una reducción de consumo.

---

### APN-2: Continuidad operativa y resiliencia de infraestructura crítica

**Formulación del problema.** Las interrupciones no planificadas de equipos e infraestructura generan
pérdidas económicas, incumplimiento de servicios y riesgos para la seguridad. La capacidad de respuesta
depende de la existencia de información oportuna sobre el estado de los activos y las intervenciones.

**Vínculo con el proyecto.**

| Función del sistema | Contribución a la continuidad |
|---|---|
| Estado de la orden en tiempo real | Visibilidad del avance de cada intervención. |
| Priorización por criticidad | Asignación de recursos a los equipos de mayor impacto. |
| MTTR | Mide la velocidad de restauración del servicio. |
| MTBF | Mide la confiabilidad y anticipa recurrencia de fallas. |
| Alertas de stock de piezas | Reduce esperas por repuestos no disponibles. |

**Indicadores de contribución**

| Indicador | Unidad | Meta ilustrativa |
|---|---|---|
| Tiempo medio de reparación (MTTR) | horas | Reducción respecto de la línea base. |
| Tiempo medio entre fallos (MTBF) | días | Aumento respecto de la línea base. |
| Órdenes críticas atendidas dentro del plazo | % | ≥ 90 % en el periodo evaluado. |
| Paradas no planificadas | horas/mes | Disminución sostenida. |

**Condición de éxito:** registrar de forma completa el inicio y el cierre de cada orden. La calidad del
indicador depende de la disciplina de registro.

---

### APN-3: Modernización digital y competitividad de la industria

**Formulación del problema.** Muchas organizaciones industriales gestionan el mantenimiento con planillas
dispersas y sistemas aislados, lo que limita la trazabilidad, dificulta las auditorías y reduce la capacidad
de tomar decisiones basadas en datos.

**Vínculo con el proyecto.**

| Función del sistema | Contribución a la modernización |
|---|---|
| API REST documentada | Base para integrar inventario, ERP o sistemas de producción. |
| Base de datos relacional normalizada | Información consistente y auditable. |
| Tablero de KPIs | Decisiones basadas en evidencia y no en percepciones. |
| Historial trazable | Facilita auditorías internas y externas. |
| Interfaz responsive | Acceso desde taller o campo, no solo desde oficina. |

**Indicadores de contribución**

| Indicador | Unidad | Meta ilustrativa |
|---|---|---|
| Órdenes con historial completo | % | ≥ 95 % de las órdenes cerradas. |
| Tiempo de búsqueda de historial | minutos | Reducción a menos de 1 minuto. |
| Digitalización de registros | % | Sustitución progresiva de planillas manuales. |
| Disponibilidad de la API | % | ≥ 99 % en horario operativo. |

**Condición de éxito:** adopción efectiva por parte de los técnicos y supervisores. Un sistema sin uso
recurrente no genera datos ni valor.

---

## 5. Matriz de alineación

| APN | Problema central | Funcionalidad del sistema | Indicador clave | Nivel de contribución |
|---|---|---|---|---|
| APN-1 Eficiencia energética | Sobreconsumo por equipos mal mantenidos | Historial, tipo de mantenimiento, costos | `porcentajePreventivo`, consumo por unidad | Indirecta y condicionada a medición |
| APN-2 Continuidad operativa | Paradas no planificadas e interrupciones | Estados, prioridad, MTTR, MTBF, stock | `mttrHoras`, `mtbfDias`, paradas | Directa sobre la gestión |
| APN-3 Modernización digital | Planillas dispersas y falta de trazabilidad | API, base relacional, tablero, historial | Cobertura de historial, tiempo de búsqueda | Directa sobre la capacidad de gestión |

---

## 6. Justificación y priorización

Se aplicó una escala de 1 a 5 para comparar los tres candidatos según cuatro criterios.

| Criterio | APN-1 | APN-2 | APN-3 |
|---|---|---|---|
| Relevancia nacional | 5 | 5 | 4 |
| Contribución directa del sistema | 3 | 5 | 5 |
| Facilidad de medición con los datos disponibles | 3 | 5 | 5 |
| Viabilidad en el alcance del proyecto | 4 | 5 | 5 |
| **Total** | **15** | **20** | **19** |

**APN priorizado: continuidad operativa y resiliencia de infraestructura (APN-2).** Es el problema sobre el
que el sistema incide de manera más directa, con indicadores que se calculan a partir de datos que el propio
sistema registra (fechas, estados, horas de trabajo). La modernización digital (APN-3) actúa como condición
habilitante, y la eficiencia energética (APN-1) se beneficia de forma indirecta, siempre que exista medición
de consumo.

---

## 7. Correspondencia con objetivos de desarrollo sostenible

| ODS | Relación con el proyecto |
|---|---|
| **ODS 7 — Energía asequible y no contaminante** | Mejor mantenimiento contribuye a reducir el consumo innecesario de energía. |
| **ODS 9 — Industria, innovación e infraestructura** | Digitalización del mantenimiento y gestión del ciclo de vida de los activos. |
| **ODS 12 — Producción y consumo responsables** | Menos desperdicio por fallas, reprocesos y reemplazos prematuros. |
| **ODS 8 — Trabajo decente y crecimiento económico** | Mejores condiciones de trabajo y decisiones de inversión basadas en datos. |

---

## 8. Alcance de la contribución y limitaciones

Para evitar una atribución excesiva de impacto, se establecen las siguientes precisiones:

1. **El sistema es un instrumento de gestión, no una política pública.** Su efecto depende de la decisión
   organizacional de usarlo y de la calidad de los datos registrados.
2. **La reducción de consumo energético no se deduce automáticamente.** Requiere medición por equipo y un
   programa de eficiencia que interprete los datos.
3. **Los indicadores requieren línea base.** Sin un periodo de referencia previo, las metas de mejora no
   pueden evaluarse con rigor.
4. **El alcance inicial es una sola organización.** La replicabilidad en otras plantas o sectores es una
   proyección, no un resultado demostrado.
5. **La versión 1.0 no integra SCADA ni ERP.** La conexión con esos sistemas es una evolución prevista.

---

## 9. Conclusión

El proyecto se alinea con problemas de atención nacional en la medida en que fortalece la capacidad de una
organización industrial para gestionar el mantenimiento con información trazable y oportuna. Su contribución
más directa es a la **continuidad operativa**; su aporte a la **eficiencia energética** es potencial y
depende de la medición; y su aporte a la **modernización digital** es estructural, porque sustituye registros
dispersos por una plataforma integrada.

La pertinencia pública del proyecto no reside en la tecnología empleada, sino en el tipo de decisión que
habilita: priorizar intervenciones, justificar inversiones, reducir paradas y documentar el estado de los
activos. Esa es la base sobre la cual un sistema de mantenimiento puede escalar desde una necesidad
organizacional hacia una contribución verificable al interés nacional.

---

*Documento de alineación con APN — Sistema de Gestión y Optimización de Procesos de Mantenimiento, WEC WCF (TLM).*

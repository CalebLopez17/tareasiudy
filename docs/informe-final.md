---
title: "Simulador de Gestión de Mantenimiento para Reducir el Consumo Energético en WEC WCF"
subtitle: "Informe final del proyecto. Área de Mantenimiento (TLM), WEC WCF"
author: "CALEB LOPEZ CASTRO, matrícula 2303010581"
date: "Instituto Universitario de Yucatán · Ingeniería en Sistemas Computacionales y Diseño de Software · Materia: INTELIGENCIA ARTIFICIAL I · Docente: ALFREDO DE JESUS GUTIERREZ GOMEZ · 07/12/2026"
lang: es
---


## CAPÍTULO 1: GENERALIDADES DEL PROYECTO

### 1.1 Nombre del Proyecto

Simulador de Gestión de Mantenimiento para Reducir el Consumo Energético en WEC WCF

El proyecto consiste en un simulador web que compara dos estrategias de mantenimiento, reactiva y preventiva, sobre el mismo parque de equipos. El sistema calcula el consumo eléctrico, las emisiones de CO₂, las fallas esperadas y el costo anual de cada escenario, con el fin de estimar el beneficio ambiental y económico de un programa preventivo en el área de Mantenimiento (TLM) de WEC WCF.

### 1.2 Objetivos

**Objetivo general**

Desarrollar un simulador web que permita estimar el ahorro energético, la reducción de emisiones y el beneficio económico de aplicar un programa de mantenimiento preventivo en WEC WCF, como apoyo a la toma de decisiones del área de Mantenimiento.

**Objetivos específicos**

1. Analizar el proceso actual de mantenimiento del área TLM para identificar las variables que influyen en el consumo energético y en la generación de fallas.
2. Diseñar un modelo de simulación que relacione el porcentaje de mantenimiento preventivo con la reducción de fallas, el consumo eléctrico y las emisiones de CO₂.
3. Desarrollar una aplicación web con React y Node.js que permita modificar los parámetros del escenario y consultar los resultados de forma inmediata.
4. Implementar el cálculo de indicadores de mantenimiento (MTTR, MTBF, porcentaje preventivo) y del simulador ambiental (consumo, emisiones y costo anual).
5. Validar el funcionamiento del sistema con datos representativos del área y documentar los supuestos del modelo.

### 1.3 Descripción de la problemática

El área de Mantenimiento de WEC WCF trabaja principalmente de forma reactiva: los equipos se intervienen cuando fallan. Esta práctica tiene consecuencias que van más allá del taller.

**Consumo energético innecesario.** Un equipo desalineado, con lubricación vencida, fugas de aire o componentes desgastados necesita más energía para entregar el mismo trabajo. Como no existe un programa sistemático de revisión, estas condiciones se mantienen durante meses y el consumo se refleja directamente en el recibo eléctrico de la planta.

**Fallas repetitivas.** Al no llevar un historial confiable, las mismas fallas se atienden una y otra vez sin identificar la causa. Cada parada no programada detiene la producción y obliga a pagar horas extra, refacciones urgentes y tiempos muertos.

**Registro disperso.** El área utiliza planillas electrónicas y sistemas aislados entre talleres. Esto consume alrededor de 3.5 horas diarias por técnico en tareas administrativas y produce un 15% de registros con inconsistencias, lo que impide calcular indicadores confiables.

**Falta de evidencia para decidir.** La gerencia no cuenta con datos que permitan comparar el costo de mantener los equipos contra el costo de no hacerlo. Sin esa comparación, el mantenimiento preventivo se percibe como un gasto y se posterga, aunque a mediano plazo resulte más caro.

El problema se relaciona con el cambio climático y la contaminación, uno de los problemas de atención nacional: la energía que se desperdicia por un mantenimiento deficiente se traduce en emisiones que podrían evitarse. El proyecto no mide emisiones reales, pero construye un modelo que permite estimar cuánto se ahorraría al modificar la estrategia de mantenimiento.

### 1.4 Justificación

**Motivo ambiental.** El consumo eléctrico de un parque de equipos industriales puede reducirse entre 5% y 10% cuando se atienden de forma planificada la lubricación, la alineación y la limpieza. Esa reducción se traduce en menos combustión en las plantas generadoras y, por lo tanto, en menos emisiones de CO₂. El simulador hace visible ese beneficio, que normalmente queda oculto en el recibo de luz.

**Motivo económico.** Cada falla tiene un costo directo (refacciones, mano de obra) y un costo indirecto (producción detenida). El simulador compara ambos escenarios y muestra el ahorro neto después de pagar el programa preventivo. Con el escenario base, el ahorro estimado es de $305,100 anuales y el retorno del programa supera el 130%.

**Motivo académico.** El proyecto integra bases de datos, desarrollo web, modelado de sistemas y análisis de indicadores. Además, obliga a explicar los supuestos del modelo, una práctica necesaria en cualquier estudio de ingeniería.

**Por qué la simulación.** Medir el impacto real requeriría operar la planta durante un año con dos estrategias distintas, lo cual no es viable. La simulación permite comparar escenarios en segundos, con supuestos explícitos y parámetros ajustables, y deja la base para validar el modelo cuando existan mediciones de campo.

### 1.5 Límites y alcances

**Incluye**

- Simulador que compara la operación reactiva contra un programa preventivo.
- Cálculo de consumo eléctrico, emisiones de CO₂, fallas, horas de parada y costo anual para cada escenario.
- Parámetros ajustables: número de equipos, horas de operación, potencia, tarifa, factor de emisión, costo de falla, costo preventivo y metas del programa.
- Registro y seguimiento de órdenes de mantenimiento con folio automático.
- Catálogo de equipos, técnicos y repuestos.
- Tablero con indicadores MTTR, MTBF, porcentaje preventivo y costo acumulado.
- API REST documentada y base de datos relacional.
- Datos de ejemplo deterministas para reproducir las pruebas.

**No incluye**

- Medición directa de consumo eléctrico con analizadores de redes o sensores.
- Integración con SCADA, ERP o sistemas de inventario.
- Cálculo de la huella de carbono corporativa completa; solo se estima la electricidad consumida por el parque simulado.
- Autenticación avanzada, roles y auditoría.
- Migración de historiales anteriores.
- Adquisición de refacciones o gestión de compras.

### 1.6 Planificación

El proyecto se organizó en seis fases de un mes cada una, con revisión al final de cada etapa.

| Fase | Actividad principal | Duración |
|---|---|---|
| 1. Análisis | Entrevistas con el personal, revisión de órdenes y definición de variables del modelo. | Mes 1 |
| 2. Diseño | Arquitectura, modelo de datos, fórmulas de simulación y prototipos de pantalla. | Mes 2 |
| 3. Backend | Base de datos, API, validaciones y motor de cálculo del simulador. | Meses 3 y 4 |
| 4. Frontend | Pantallas de órdenes, equipos, técnicos, tablero y simulador. | Meses 4 y 5 |
| 5. Pruebas | Pruebas funcionales, validación de fórmulas y corrección de errores. | Mes 5 |
| 6. Entrega | Documentación, informe y presentación de resultados. | Mes 6 |

El detalle de las actividades y su traslape se presenta en el diagrama de Gantt que acompaña a este informe.

### 1.7 Alineación con el Problema de Atención Nacional

De los quince problemas de atención nacional revisados, el proyecto se vincula con **cambio climático y contaminación**, en el componente de eficiencia energética del aparato productivo.

La relación es la siguiente: un programa de mantenimiento preventivo mantiene los equipos dentro de sus parámetros de diseño, reduce el consumo eléctrico por unidad producida y disminuye las fallas que obligan a reprocesar o a arrancar equipos de respaldo. El simulador cuantifica esa relación y permite comparar el escenario actual contra uno con mayor proporción de mantenimiento planificado.

La contribución es indirecta y condicionada. El software no reduce emisiones por sí mismo; lo que hace es estimar el efecto de una decisión de mantenimiento y ponerla en términos de energía, CO₂ y dinero. La reducción real depende de que el programa se ejecute y de que existan mediciones que confirmen el modelo.

---

## CAPÍTULO 2: MARCO TEÓRICO Y CASOS DE ÉXITO

### 2.1 Índice temático

1. Fundamentos de ingeniería de software
   - Ciclo de vida del software
   - Metodologías ágiles
   - Diseño modular
2. Arquitecturas web
   - Cliente-servidor
   - APIs REST
   - Aplicaciones responsivas
3. Bases de datos relacionales
   - Modelo entidad-relación
   - Normalización
   - Integridad y transacciones
4. Gestión del mantenimiento
   - Mantenimiento correctivo, preventivo y predictivo
   - Indicadores MTTR y MTBF
   - Criticidad de equipos
5. Eficiencia energética y medio ambiente
   - Consumo eléctrico en equipos industriales
   - Factor de emisión y huella de carbono
   - Relación entre mantenimiento y consumo
6. Simulación de sistemas
   - Modelos deterministas
   - Análisis de escenarios
   - Supuestos y limitaciones

### 2.2 Marco teórico

**Mantenimiento industrial.** El mantenimiento correctivo se ejecuta después de que el equipo falla. El preventivo se programa con base en el tiempo o en el uso, y busca intervenir antes de la falla. El predictivo utiliza mediciones (vibración, temperatura, corriente) para estimar el momento adecuado. La literatura coincide en que una mayor proporción de trabajo planificado reduce las paradas no programadas, aunque requiere inversión inicial y disciplina de registro.

**Indicadores de mantenimiento.** El MTTR (Mean Time To Repair) mide el tiempo promedio de reparación. El MTBF (Mean Time Between Failures) mide el tiempo promedio entre fallas. El porcentaje de mantenimiento preventivo indica qué parte del trabajo es planificado. Estos indicadores permiten comparar equipos y evaluar la evolución de la estrategia.

**Consumo energético.** La energía que consume un equipo depende de su potencia, de las horas de operación y de su condición mecánica. La fórmula básica es:

```
Consumo (kWh) = Potencia (kW) × Horas de operación (h)
```

Cuando un equipo pierde eficiencia por falta de mantenimiento, la potencia necesaria para entregar el mismo trabajo aumenta. Por eso, recuperar sus condiciones de diseño reduce el consumo sin cambiar la producción.

**Emisiones de CO₂.** La electricidad consumida se asocia a un factor de emisión que depende de la matriz energética. Para México se utiliza un valor de referencia cercano a 0.431 kg CO₂ por kWh. La estimación es:

```
Emisiones (kg CO₂) = Consumo (kWh) × Factor de emisión (kg CO₂/kWh)
```

**Simulación de escenarios.** Un modelo determinista calcula resultados a partir de parámetros de entrada y supuestos fijos. No pretende predecir con exactitud el futuro, sino comparar alternativas bajo las mismas condiciones. Su utilidad depende de que los supuestos sean explícitos y de que los parámetros se puedan ajustar cuando existan mejores datos.

### 2.3 Estado del arte

**Sistema de gestión de mantenimiento para PYMES (2023).** Un proyecto universitario desarrolló una aplicación web con Python, Django y PostgreSQL para registrar órdenes e historial de equipos. Redujo el tiempo de registro en un 60%, pero presentó problemas de rendimiento al superar las 500 transacciones diarias. La lección fue separar responsabilidades desde el inicio para facilitar el crecimiento.

**Implantación de un ERP en la nube para mantenimiento (2022).** Un estudio de mercado documentó empresas que adoptaron soluciones SaaS. Los casos reportaron reducciones cercanas al 40% en costos y mejoras en trazabilidad, aunque el resultado dependió de la capacitación del personal y de la calidad de los datos migrados.

**Estimación de ahorro energético por mantenimiento (2021).** Diversos estudios de eficiencia energética reportan que los programas de mantenimiento reducen el consumo entre 5% y 15% en motores, bombas y compresores. La variación depende del estado inicial de los equipos y de la calidad de las intervenciones.

**Simuladores de mantenimiento.** Existen herramientas comerciales que modelan la confiabilidad de activos y el impacto de distintas políticas de mantenimiento. Su costo y complejidad las aleja de una empresa mediana. Este proyecto propone una versión simplificada, enfocada en el vínculo entre mantenimiento, energía y costo, que pueda usarse sin capacitación especializada.

---

## CAPÍTULO 3: METODOLOGÍA

### 3.1 Desarrollo del proyecto

Se utilizó una metodología híbrida: una fase inicial de análisis y documentación, y después ciclos cortos de desarrollo con revisión al final de cada uno.

| Objetivo | Actividad |
|---|---|
| Analizar el proceso actual | Sprint 1: entrevistas, revisión de órdenes y definición de variables (2 semanas). |
| Diseñar arquitectura y modelo | Sprints 2 y 3: base de datos, API y fórmulas de simulación (3 semanas). |
| Desarrollar el sistema | Sprints 4 a 7: backend, frontend, tablero y simulador (8 semanas). |
| Implementar la base y las APIs | Sprints 5 y 6: rutas, validaciones e integración con Prisma (3 semanas). |
| Validar el sistema | Sprint 8: pruebas funcionales y comparación de resultados (2 semanas). |

**Roles.** El estudiante asumió el desarrollo y la coordinación de las revisiones. El supervisor del área de Mantenimiento actuó como usuario principal y validó las variables del modelo.

### 3.2 Modelo de simulación

El simulador compara dos escenarios sobre el mismo parque de equipos.

**Escenario reactivo (situación actual).** Se registran las fallas del último periodo, el consumo eléctrico estimado y el costo de las intervenciones correctivas.

**Escenario preventivo (propuesto).** Se modifica la proporción de mantenimiento planificado y se estiman los efectos en fallas, consumo y costo.

Las ecuaciones utilizadas son:

```
Consumo base (kWh) = equipos × horas de operación × potencia promedio
Consumo preventivo (kWh) = consumo base × (1 - ahorro energético)
Fallas preventivas = fallas base × (1 - reducción de fallas)
Emisiones (t CO₂) = consumo (kWh) × factor de emisión / 1000
Costo total = costo de energía + costo de fallas + costo del programa preventivo
Ahorro anual = costo total reactivo - costo total preventivo
Retorno del programa = ahorro anual / costo del programa preventivo × 100
```

**Supuestos del escenario base**

| Parámetro | Valor |
|---|---|
| Equipos | 10 |
| Horas de operación al año | 4,000 |
| Potencia promedio por equipo | 15 kW |
| Tarifa eléctrica | $2.80 por kWh |
| Factor de emisión | 0.431 kg CO₂/kWh |
| Fallas al año | 60 |
| Costo promedio por falla | $18,000 |
| Horas de parada por falla | 8 |
| Costo por intervención preventiva | $3,500 |
| Preventivos actuales | 24 al año |
| Meta de mantenimiento preventivo | 60% |
| Ahorro energético por equipo atendido | 7% |
| Reducción esperada de fallas | 30% |

El modelo es determinista. No incorpora aleatoriedad ni curvas de degradación, por lo que sus resultados deben interpretarse como una estimación para comparar alternativas, no como un pronóstico.

### 3.3 Herramientas y tecnologías

| Capa | Tecnología | Motivo de la elección |
|---|---|---|
| Interfaz | React 18 con Vite | Componentes reutilizables y recarga rápida durante el desarrollo. |
| Estilos | Tailwind CSS | Interfaces responsivas sin hojas de estilo extensas. |
| Estado del servidor | React Query | Caché y actualización automática después de cada cálculo. |
| Gráficas | Recharts | Comparación visual de los dos escenarios. |
| Servidor | Node.js con Express | Mismo lenguaje del cliente y suficiente rendimiento para uso interno. |
| Base de datos | SQLite en desarrollo y PostgreSQL en producción | SQLite simplifica la ejecución local; PostgreSQL ofrece concurrencia en producción. |
| ORM | Prisma | Esquema declarativo y consultas parametrizadas. |
| Validación | Zod | Control de los parámetros del simulador y de los formularios. |
| Control de versiones | Git y GitHub | Historial de cambios y respaldo del código. |

---

## CAPÍTULO 4: RESULTADOS, CONCLUSIÓN Y RETROSPECTIVA

### 4.1 Resultados obtenidos

Se desarrolló una aplicación funcional con cinco módulos: tablero de indicadores, órdenes de mantenimiento, equipos, técnicos y simulador. La base de datos se cargó con 84 órdenes de ejemplo, 10 equipos, 6 técnicos y 8 repuestos. Con esos datos, el tablero reporta un MTTR de 7.8 horas, un MTBF de 44.8 días y un 58.3% de mantenimiento preventivo.

**Resultados del simulador con el escenario base**

| Indicador | Reactiva (actual) | Preventiva (simulada) | Diferencia |
|---|---|---|---|
| Consumo eléctrico | 600,000 kWh | 558,000 kWh | 42,000 kWh menos |
| Emisiones de CO₂ | 258.6 t | 240.5 t | 18.1 t menos (7%) |
| Fallas al año | 60 | 42 | 30% menos |
| Horas de parada | 480 h | 336 h | 144 h menos |
| Costo energético | $1,680,000 | $1,562,400 | $117,600 menos |
| Costo de fallas | $1,080,000 | $756,000 | $324,000 menos |
| Costo del programa preventivo | $84,000 | $220,500 | $136,500 más |
| Costo total anual | $2,844,000 | $2,538,900 | $305,100 de ahorro |

El retorno del programa se estima en 138%, es decir, cada peso invertido en mantenimiento preventivo devuelve alrededor de $1.38 en ahorro. La reducción de emisiones equivale a retirar de circulación cerca de cuatro automóviles durante un año, como referencia ilustrativa.

**Funcionalidades verificadas**

1. Registro de una orden desde la interfaz, con folio automático y validación de campos.
2. Cambio de estado siguiendo las transiciones permitidas: abierta, en progreso, en espera y cerrada.
3. Consulta del historial por equipo, estado y tipo de mantenimiento.
4. Cálculo automático de MTTR, MTBF, porcentaje preventivo y costo acumulado.
5. Simulación de escenarios con parámetros ajustables y comparación gráfica.

### 4.2 Conclusiones y lecciones aprendidas

**Conclusiones**

1. El mantenimiento preventivo puede justificarse con números. El simulador muestra que el ahorro en energía y fallas supera el costo del programa, incluso con supuestos conservadores.

2. La simulación es una herramienta útil cuando no se puede experimentar en la operación real. Permite comparar alternativas y discutir supuestos, en lugar de decidir por percepción.

3. El vínculo entre mantenimiento y medio ambiente existe, pero necesita medirse. Sin datos de consumo por equipo, el beneficio se estima; con medición, se puede verificar y ajustar el modelo.

4. La separación entre cliente y servidor facilitó el desarrollo. La API se probó por separado y el frontend consumió los mismos endpoints sin duplicar cálculos.

5. Los indicadores deben calcularse en un solo lugar. Tener el cálculo en el backend evita que dos pantallas muestren cifras distintas.

**Lecciones aprendidas**

- Lo más difícil fue definir los supuestos del modelo. Elegir un valor para el ahorro energético o para la reducción de fallas obliga a revisar literatura y a aceptar que el resultado es una aproximación.
- El diseño de la base de datos debería revisarse antes de programar. Un cambio en la relación entre órdenes y repuestos obligó a modificar varias rutas.
- Probar con datos realistas desde el inicio ayuda a detectar problemas que un conjunto mínimo no muestra.
- Documentar las decisiones y sus motivos ahorra tiempo cuando se retoma el proyecto después de varios días.

### 4.3 Propuesta de mejora y trabajos futuros

**Versión 2.0**

1. Integrar medición real de consumo eléctrico mediante analizadores de redes o medidores inteligentes.
2. Incorporar curvas de degradación y aleatoriedad para que el modelo se acerque más al comportamiento real.
3. Agregar autenticación con roles para técnicos, supervisores y gerencia.
4. Exportar los resultados de la simulación a PDF y Excel.
5. Incluir costos de mantenimiento predictivo y comparar tres estrategias en lugar de dos.

**Trabajos futuros**

- Validar el modelo con un periodo de medición en una línea de producción.
- Extender el análisis a otros consumos, como aire comprimido o vapor.
- Calcular la huella de carbono completa del área, no solo la electricidad.
- Estudiar el efecto de la capacitación del personal en la reducción de fallas.
- Replicar el simulador en otras áreas o plantas de WEC WCF.

### 4.4 Retrospectiva personal

**¿Qué fue lo más difícil y cómo se resolvió?**

Lo más difícil fue encontrar valores defendibles para el modelo. Al principio quería usar cifras exactas, pero no existían mediciones. La solución fue investigar rangos reportados en estudios de eficiencia energética, elegir valores conservadores y documentarlos como supuestos. Así el simulador no promete precisiones que no puede cumplir.

**¿Qué fue lo que más me gustó del proceso?**

Ver cómo una decisión técnica se convertía en un número comprensible. Cuando el simulador mostró que un programa preventivo podía ahorrar más de $300,000 al año y evitar 18 toneladas de CO₂, el proyecto dejó de ser un ejercicio académico y se volvió una herramienta para discutir con la gerencia. También disfruté aprender React y Tailwind, que al inicio me parecían complicados.

**¿Recomendaría este proyecto a otros estudiantes?**

Sí, especialmente a quienes trabajan y pueden observar un problema concreto en su entorno. Un proyecto así obliga a hablar con usuarios, a justificar supuestos y a entregar algo que funcione. La recomendación es elegir un problema acotado, documentar las fuentes de los parámetros y no prometer resultados que el modelo no puede sostener.

---

## Referencias

- Frexus. (2026). Guía completa para estructurar un proyecto de impacto. https://www.frexus.dev/post/estructura-de-un-proyecto/
- Frexus. (2026). Atención a los problemas nacionales de México. https://www.frexus.dev/slides/apn.html
- Mobley, R. K. (2002). An Introduction to Predictive Maintenance. Butterworth-Heinemann.
- Pressman, R. S. (2010). Ingeniería del software: un enfoque práctico. McGraw-Hill.
- Secretaría de Energía. (2023). Factores de emisión del Sistema Eléctrico Nacional.
- Sommerville, I. (2016). Software Engineering. Pearson.
- Documentación oficial de React, Node.js, Express, Prisma y Zod.



# Anexo A. Evidencias del sistema en funcionamiento

Las siguientes capturas corresponden al sistema implementado y ejecutándose localmente. La aplicación permite registrar órdenes de mantenimiento, asignar técnicos, dar seguimiento al estado, consultar indicadores clave (MTTR, MTBF, porcentaje de mantenimiento preventivo y costos) y simular el efecto de un programa preventivo sobre el consumo eléctrico, las emisiones y el costo anual.

![Figura 1. Panel de control con los indicadores clave de mantenimiento y gráficas de distribución.](img/captura-dashboard.jpg){width=16cm}

![Figura 2. Módulo de órdenes de mantenimiento con filtros, tipos, prioridades y acciones de cambio de estado.](img/captura-ordenes.jpg){width=16cm}

![Figura 3. Catálogo de equipos bajo mantenimiento en WEC WCF.](img/captura-equipos.jpg){width=16cm}

![Figura 4. Técnicos de mantenimiento y su carga de trabajo.](img/captura-tecnicos.jpg){width=16cm}

![Figura 5. Simulador de escenarios: comparación entre operación reactiva y programa preventivo.](img/captura-simulador.jpg){width=14cm}

![Figura 6. Diagrama de Gantt del proyecto (planificación de seis fases).](img/diagrama-gantt.jpg){width=16cm}

![Figura 7. Diagrama entidad-relación de la base de datos.](img/diagrama-er.jpg){width=16cm}

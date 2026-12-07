# Plan de Pruebas

**Proyecto:** Sistema de Gestión y Optimización de Procesos de Mantenimiento para WEC WCF
**Área:** Mantenimiento (TLM)
**Documento:** Plan de pruebas, versión 1.0

---

## 1. Objetivo

Verificar que el sistema cumple los requisitos funcionales y no funcionales definidos para la gestión de
mantenimiento, con énfasis en:

- La integridad del registro de equipos, técnicos, piezas y órdenes.
- La correcta aplicación de las reglas de negocio (transiciones de estado, stock, folios únicos).
- La exactitud de los indicadores (MTTR, MTBF, porcentaje preventivo, costos).
- La usabilidad del tablero y de los formularios para el personal de mantenimiento.
- La estabilidad de la API y la consistencia de los datos ante operaciones concurrentes.

---

## 2. Alcance

### 2.1 Incluido

| Elemento | Cobertura |
|---|---|
| API REST | Todos los endpoints definidos en `docs/api.md`. |
| Reglas de negocio | Validaciones, transiciones de estado, cálculo de KPIs, control de stock. |
| Base de datos | Integridad referencial, restricciones únicas y transacciones. |
| Interfaz web | Formularios, listados, filtros y tablero de indicadores. |
| Flujos completos | Registro y cierre de una orden; consulta de KPIs. |
| Usabilidad | Validación con técnicos y supervisores en un entorno controlado. |

### 2.2 Excluido

| Elemento | Motivo |
|---|---|
| Pruebas de carga a gran escala (miles de usuarios) | Fuera del alcance de la versión académica. |
| Penetración y auditoría de seguridad formal | Se aplican revisiones básicas, no un pentest certificado. |
| Compatibilidad con hardware industrial o SCADA | El sistema no se integra físicamente con equipos. |
| Migración de datos históricos | No contemplada en la versión 1.0. |
| Aplicación móvil nativa | Solo se valida el diseño responsive en navegador. |

---

## 3. Entorno y datos de prueba

| Componente | Configuración |
|---|---|
| Backend | Node.js 20, Express, Prisma; base SQLite de pruebas. |
| Frontend | React 18 servido por Vite en modo desarrollo. |
| Navegadores | Chrome y Edge en versiones actuales; Firefox como verificación secundaria. |
| Datos | Base reiniciada desde `prisma/seed.js` antes de cada ciclo. |
| Usuarios de prueba | Perfiles simulados de técnico, supervisor y gerencia. |

**Conjunto mínimo de datos semilla**

| Entidad | Cantidad | Observación |
|---|---|---|
| Técnicos | 3 | Uno por especialidad; al menos uno inactivo. |
| Equipos | 4 | Estados `OPERATIVO`, `EN_MANTENIMIENTO` y `FUERA_SERVICIO`. |
| Piezas | 5 | Incluye una pieza con stock bajo y otra sin stock. |
| Órdenes | 12 | Mezcla de tipos, prioridades y estados; varias cerradas para calcular KPIs. |

---

## 4. Estrategia y tipos de prueba

| Tipo | Objetivo | Herramienta propuesta | Responsable |
|---|---|---|---|
| **Unitarias** | Validar funciones puras: cálculo de KPIs, transiciones de estado, validaciones. | Vitest / Jest | Desarrollo |
| **Integración** | Verificar rutas, validación Zod, Prisma y base de datos en conjunto. | Supertest + Vitest | Desarrollo |
| **End-to-End (E2E)** | Recorrer flujos completos desde la interfaz hasta la base de datos. | Playwright | QA / Desarrollo |
| **Aceptación (UAT)** | Confirmar que el sistema satisface las necesidades del área de Mantenimiento. | Guion de usuario + observación | Supervisor TLM |
| **No funcionales** | Revisar tiempos de respuesta, usabilidad y comportamiento responsive. | DevTools, checklist | QA |

**Pirámide de pruebas adoptada:** muchas pruebas unitarias, una capa intermedia de integración y un conjunto
reducido de flujos E2E críticos, para equilibrar velocidad y confianza.

---

## 5. Casos de prueba unitarias

| ID | Descripción | Pasos | Resultado esperado |
|---|---|---|---|
| UT-01 | Cálculo de MTTR con órdenes cerradas | 1. Preparar 3 órdenes correctivas cerradas con 4, 6 y 8 horas. 2. Ejecutar el cálculo. | `mttrHoras = 6`. |
| UT-02 | MTTR sin órdenes cerradas | 1. Dejar el conjunto de órdenes correctivas cerradas vacío. 2. Ejecutar el cálculo. | Devuelve `0` sin lanzar error de división. |
| UT-03 | Cálculo de MTBF | 1. Definir un periodo de 30 días con 3 fallos. 2. Ejecutar el cálculo. | `mtbfDias = 10`. |
| UT-04 | Porcentaje preventivo | 1. Preparar 4 preventivos y 16 órdenes totales. 2. Calcular. | `porcentajePreventivo = 25.00`. |
| UT-05 | Porcentaje preventivo sin órdenes | 1. Total de órdenes igual a cero. 2. Calcular. | Devuelve `0`, sin excepción. |
| UT-06 | Transición válida `ABIERTA → EN_PROGRESO` | 1. Crear orden en `ABIERTA`. 2. Aplicar transición. | Transición aceptada. |
| UT-07 | Transición inválida `CERRADA → EN_PROGRESO` | 1. Crear orden cerrada. 2. Intentar reabrir. | Rechazo con error de regla de negocio. |
| UT-08 | Registro automático de `fechaCierre` | 1. Cerrar una orden en progreso. 2. Revisar la entidad resultante. | `fechaCierre` no nula y posterior a `fechaInicio`. |
| UT-09 | Validación de prioridad | 1. Enviar prioridad `URGENTE`. 2. Validar con Zod. | Error de validación con mensaje de valores permitidos. |
| UT-10 | Validación de cantidad de pieza | 1. Enviar `cantidad = 0`. 2. Validar. | Error de validación; la cantidad debe ser mayor que cero. |
| UT-11 | Generación de folio | 1. Crear dos órdenes en el mismo mes. 2. Comparar folios. | Folios únicos y correlativos con formato `OM-AAAA-NNNN`. |
| UT-12 | Suma de costo total | 1. Preparar órdenes con costos 100, 250.5 y 0. 2. Calcular. | `costoTotal = 350.5`. |

---

## 6. Casos de prueba de integración

| ID | Descripción | Pasos | Resultado esperado |
|---|---|---|---|
| IT-01 | Alta de equipo | 1. `POST /api/equipos` con datos válidos. 2. Consultar la base. | `201` y registro persistido con `id`. |
| IT-02 | Código de equipo duplicado | 1. Crear equipo con `codigo` existente. | `409` y mensaje de conflicto. |
| IT-03 | Actualización de equipo | 1. `PUT /api/equipos/:id` con nuevo estado. 2. `GET`. | `200` y datos actualizados. |
| IT-04 | Eliminación de equipo con órdenes | 1. Intentar `DELETE` sobre un equipo con órdenes. | `409`; no se elimina el registro. |
| IT-05 | Listado de órdenes sin filtros | 1. `GET /api/ordenes`. | `200` con todas las órdenes sembradas. |
| IT-06 | Filtro por estado y tipo | 1. `GET /api/ordenes?estado=CERRADA&tipo=PREVENTIVO`. | Solo órdenes que cumplen ambos criterios. |
| IT-07 | Filtro por equipo | 1. `GET /api/ordenes?equipoId=8`. | Todas las órdenes pertenecen al equipo 8. |
| IT-08 | Filtro con valor inválido | 1. `GET /api/ordenes?estado=FINALIZADA`. | `400` con detalle de validación. |
| IT-09 | Alta de orden con piezas | 1. `POST /api/ordenes` con dos piezas. 2. Consultar orden y stock. | `201`; se crean líneas en `OrdenPieza` y el stock se descuenta. |
| IT-10 | Stock insuficiente | 1. Solicitar cantidad mayor al stock disponible. | `409`; no se crea la orden ni se altera el stock. |
| IT-11 | Atomicidad de la orden | 1. Enviar una orden con una pieza válida y otra inexistente. | Falla completa; no quedan registros parciales. |
| IT-12 | Cambio de estado por `PATCH` | 1. `PATCH /api/ordenes/:id/estado` con `EN_PROGRESO`. | `200`; estado actualizado y `fechaInicio` registrada si correspondía. |
| IT-13 | Transición no permitida | 1. Intentar `CERRADA → ABIERTA` por `PATCH`. | `409` con mensaje de transición inválida. |
| IT-14 | Cálculo de KPIs | 1. `GET /api/kpis` sobre datos semilla. 2. Comparar con cálculo manual. | Valores coinciden; las agrupaciones suman el total. |
| IT-15 | Disponibilidad | 1. `GET /api/health`. | `200` con `status: "ok"`. |
| IT-16 | Simulación con valores por defecto | 1. `POST /api/simulacion` sin cuerpo. | `200` con escenarios `reactiva` y `preventiva` y diferencias calculadas. |
| IT-17 | Simulación con parámetro inválido | 1. Enviar `porcentajePreventivo = 120`. | `400` con detalle de validación. |

---

## 7. Casos de prueba End-to-End

| ID | Descripción | Pasos | Resultado esperado |
|---|---|---|---|
| E2E-01 | Registro completo de una orden | 1. Abrir el formulario de nueva orden. 2. Seleccionar equipo, técnico, tipo y prioridad. 3. Guardar. 4. Verificar en el listado. | La orden aparece con folio generado y estado `ABIERTA`. |
| E2E-02 | Inicio y cierre de una orden | 1. Abrir una orden en `ABIERTA`. 2. Cambiar a `EN_PROGRESO`. 3. Registrar horas y costo. 4. Cerrar. | Estado `CERRADA`, fecha de cierre visible y datos de costo persistidos. |
| E2E-03 | Consumo de piezas | 1. Editar una orden. 2. Añadir una pieza y cantidad. 3. Guardar. 4. Consultar stock. | La pieza queda asociada y el stock disminuye. |
| E2E-04 | Filtros del listado | 1. Aplicar filtro por estado y tipo. 2. Limpiar filtros. | El listado se actualiza sin recargar la página y vuelve al total al limpiar. |
| E2E-05 | Tablero de KPIs | 1. Abrir el tablero. 2. Comparar tarjetas y gráficos. | Los valores son coherentes entre sí y con el listado de órdenes. |
| E2E-06 | Actualización tras mutación | 1. Crear una orden. 2. Volver al tablero sin recargar. | React Query invalida la caché y los KPIs reflejan la nueva orden. |
| E2E-07 | Validación en formulario | 1. Enviar el formulario sin equipo ni descripción. | Se muestran mensajes de error y no se envía la petición. |
| E2E-08 | Diseño responsive | 1. Abrir la aplicación en ancho de tableta y móvil. | Formularios y tablas utilizables, sin desbordes horizontales no intencionales. |
| E2E-09 | Simulación de escenarios | 1. Abrir el simulador. 2. Ejecutar con valores iniciales. 3. Cambiar la meta preventiva. | Se muestran tarjetas, gráfica y tabla; al cambiar un parámetro los resultados se recalculan. |

---

## 8. Casos de aceptación (UAT)

| ID | Escenario | Perfil | Criterio de aceptación |
|---|---|---|---|
| UAT-01 | Registrar una orden en menos de 2 minutos | Técnico | El usuario completa el formulario sin asistencia y sin errores de interpretación. |
| UAT-02 | Consultar el historial de un equipo | Supervisor | Encuentra las órdenes del equipo en menos de 30 segundos. |
| UAT-03 | Interpretar el tablero | Gerencia | Identifica correctamente el estado general, el porcentaje preventivo y el costo total. |
| UAT-04 | Cerrar una orden con piezas | Técnico | El flujo completo se realiza sin pasos ambiguos y el stock se refleja. |
| UAT-05 | Mensajes de error comprensibles | Todos | Los mensajes indican qué corregir y no exponen detalles técnicos. |
| UAT-06 | Consistencia de la información | Supervisor | Los datos mostrados coinciden con los registrados en la base. |

**Escala de valoración de usabilidad:** 1 (muy deficiente) a 5 (excelente). Se considera aceptable un
promedio igual o superior a **4.0** en las tareas críticas (UAT-01 a UAT-04).

---

## 9. Criterios de aceptación de KPIs

Los indicadores se validan contrastando el resultado de la API con un cálculo manual sobre el mismo conjunto
de datos.

| KPI | Definición operativa | Criterio de aceptación |
|---|---|---|
| `totalOrdenes` | Total de órdenes registradas | Igual al conteo manual; sin duplicados. |
| `abiertas` / `enProgreso` / `cerradas` | Conteo por estado | La suma de estados coincide con `totalOrdenes`. |
| `preventivos` / `correctivos` / `predictivos` | Conteo por tipo | La suma de tipos coincide con `totalOrdenes`. |
| `mttrHoras` | Promedio de horas de correctivos cerrados | Diferencia máxima de ±0.01 respecto del cálculo manual. |
| `mtbfDias` | Días del periodo / fallos | Diferencia máxima de ±0.01; periodo y fallos documentados. |
| `porcentajePreventivo` | Preventivos / total × 100 | Diferencia máxima de ±0.01 puntos porcentuales. |
| `costoTotal` | Suma de costos | Diferencia máxima de ±0.01 respecto de la suma manual. |
| `ordenesPorMes` | Agrupación mensual | La suma de cantidades coincide con `totalOrdenes`. |
| `ordenesPorEstado` | Distribución por estado | Coincide con los conteos individuales. |
| `ordenesPorTipo` | Distribución por tipo | Coincide con los conteos individuales. |

**Regla de consistencia global:** `ordenesPorMes`, `ordenesPorEstado` y `ordenesPorTipo` deben sumar el
mismo total. Cualquier discrepancia se considera defecto de severidad alta.

---

## 10. Criterios de entrada y salida

### 10.1 Entrada

- Esquema de base de datos migrado y datos semilla cargados.
- API y cliente en ejecución en el entorno de pruebas.
- Casos de prueba revisados y aprobados.
- Endpoint `/api/health` respondiendo correctamente.

### 10.2 Salida

| Criterio | Umbral |
|---|---|
| Casos críticos y altos ejecutados | 100 % |
| Casos críticos aprobados | 100 % |
| Casos totales aprobados | ≥ 95 % |
| Defectos críticos abiertos | 0 |
| Defectos altos abiertos | 0 |
| Promedio de usabilidad UAT | ≥ 4.0 / 5 |
| Consistencia de KPIs | 100 % de coincidencia con el cálculo manual |

---

## 11. Gestión de defectos

| Severidad | Descripción | Tiempo objetivo de corrección |
|---|---|---|
| **Crítica** | Pérdida o corrupción de datos; imposibilidad de operar; KPI incorrecto. | Inmediata, antes de continuar el ciclo. |
| **Alta** | Funcionalidad principal bloqueada sin alternativa. | 1 día hábil. |
| **Media** | Comportamiento incorrecto con solución alternativa. | 3 días hábiles. |
| **Baja** | Detalle visual o texto mejorable. | Siguiente iteración. |

**Ciclo de vida del defecto:** detección → registro (ID, severidad, pasos, evidencia) → asignación →
corrección → reverificación → cierre.

---

## 12. Cronograma de ejecución

| Semana | Actividad |
|---|---|
| Semana 1 | Preparación del entorno, datos semilla y pruebas unitarias. |
| Semana 2 | Pruebas de integración de todos los endpoints. |
| Semana 3 | Pruebas E2E y corrección de defectos. |
| Semana 4 | Validación de KPIs, UAT con usuarios y cierre del informe. |

---

## 13. Riesgos de las pruebas

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Datos semilla insuficientes para KPIs | Media | Alto | Diseñar un conjunto con órdenes cerradas y fechas variadas. |
| Disponibilidad limitada de usuarios para UAT | Media | Medio | Agendar sesiones con anticipación y ofrecer guion escrito. |
| Diferencias entre SQLite y PostgreSQL | Baja | Alto | Ejecutar la suite de integración también sobre PostgreSQL antes de la entrega. |
| Pruebas E2E frágiles por cambios de interfaz | Media | Medio | Selectores estables (`data-testid`) y flujos acotados. |
| Falta de tiempo para corrección de defectos | Media | Alto | Priorizar por severidad y congelar alcance al inicio de la semana 4. |

---

## 14. Entregables de la fase de pruebas

1. Suite automatizada de pruebas unitarias y de integración.
2. Flujos E2E documentados y ejecutables.
3. Registro de ejecución con resultados por caso (aprobado / fallido / bloqueado).
4. Listado de defectos con severidad y estado.
5. Informe de validación de KPIs con cálculos manuales de respaldo.
6. Acta de aceptación de usuario firmada por el área de Mantenimiento (TLM).

---

*Documento del plan de pruebas del Sistema de Gestión y Optimización de Procesos de Mantenimiento, WEC WCF (TLM).*

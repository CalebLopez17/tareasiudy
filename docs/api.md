# Documentación de la API REST

**Proyecto:** Sistema de Gestión y Optimización de Procesos de Mantenimiento para WEC WCF
**Área:** Mantenimiento (TLM)
**Versión del contrato:** 1.0

---

## 1. Convenciones generales

| Elemento | Convención |
|---|---|
| URL base | `http://localhost:4000/api` |
| Formato | JSON codificado en UTF-8 |
| Fechas | ISO 8601 (`2026-03-15T08:30:00.000Z`) |
| Identificadores | Enteros positivos |
| Campos monetarios | Números decimales; moneda de referencia: dólar estadounidense (USD) |
| Horas de trabajo | Números decimales (por ejemplo, `4.5`) |
| Cabecera de envío | `Content-Type: application/json` |

### 1.1 Códigos de estado

| Código | Significado | Uso |
|---|---|---|
| `200 OK` | Petición exitosa | Consultas y actualizaciones correctas. |
| `201 Created` | Recurso creado | Respuesta a `POST` exitoso. |
| `204 No Content` | Sin contenido | Respuesta a `DELETE` exitoso. |
| `400 Bad Request` | Solicitud inválida | Error de validación o parámetro no permitido. |
| `404 Not Found` | Recurso inexistente | Identificador no encontrado. |
| `409 Conflict` | Conflicto de estado | Folio o código duplicado; transición de estado no permitida. |
| `500 Internal Server Error` | Error del servidor | Fallo no controlado. |

### 1.2 Formato de error

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Los datos enviados no son válidos.",
    "details": [
      { "field": "prioridad", "message": "Valor no permitido. Use BAJA, MEDIA, ALTA o CRITICA." }
    ]
  }
}
```

### 1.3 Valores enumerados

| Campo | Valores permitidos |
|---|---|
| `Tecnico.especialidad` | `Electricidad`, `Mecánica`, `Instrumentación` |
| `Equipo.estado` | `OPERATIVO`, `EN_MANTENIMIENTO`, `FUERA_SERVICIO` |
| `OrdenMantenimiento.tipo` | `PREVENTIVO`, `CORRECTIVO`, `PREDICTIVO` |
| `OrdenMantenimiento.prioridad` | `BAJA`, `MEDIA`, `ALTA`, `CRITICA` |
| `OrdenMantenimiento.estado` | `ABIERTA`, `EN_PROGRESO`, `EN_ESPERA`, `CERRADA` |

---

## 2. Resumen de endpoints

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/health` | Verificación de disponibilidad del servicio. |
| `GET` | `/api/equipos` | Lista los equipos registrados. |
| `POST` | `/api/equipos` | Crea un equipo. |
| `PUT` | `/api/equipos/:id` | Actualiza un equipo existente. |
| `DELETE` | `/api/equipos/:id` | Elimina un equipo. |
| `GET` | `/api/tecnicos` | Lista los técnicos registrados. |
| `GET` | `/api/piezas` | Lista las piezas y su stock. |
| `GET` | `/api/ordenes` | Lista órdenes con filtros opcionales. |
| `POST` | `/api/ordenes` | Crea una orden de mantenimiento. |
| `PUT` | `/api/ordenes/:id` | Actualiza una orden existente. |
| `PATCH` | `/api/ordenes/:id/estado` | Cambia solo el estado de una orden. |
| `GET` | `/api/kpis` | Devuelve los indicadores consolidados. |
| `POST` | `/api/simulacion` | Compara los escenarios reactivo y preventivo. |

---

## 3. Disponibilidad del servicio

### `GET /api/health`

Comprueba que el servidor responde. Se utiliza en monitoreo y en la verificación posterior al despliegue.

**Parámetros:** ninguno.

**Respuesta `200 OK`**

```json
{
  "status": "ok",
  "service": "wec-wcf-mantenimiento-api",
  "timestamp": "2026-03-15T08:30:00.000Z",
  "uptimeSegundos": 86400
}
```

---

## 4. Equipos

### 4.1 `GET /api/equipos`

Devuelve la lista de equipos. No requiere parámetros obligatorios.

**Respuesta `200 OK`**

```json
[
  {
    "id": 7,
    "codigo": "EQ-CMP-001",
    "nombre": "Compresor de tornillo A",
    "linea": "Línea 1",
    "ubicacion": "Sala de máquinas",
    "estado": "OPERATIVO",
    "fechaInstalacion": "2021-05-10T00:00:00.000Z",
    "createdAt": "2026-01-08T13:20:00.000Z"
  },
  {
    "id": 8,
    "codigo": "EQ-BMB-002",
    "nombre": "Bomba centrífuga de alimentación",
    "linea": "Línea 2",
    "ubicacion": "Cuarto de bombas",
    "estado": "EN_MANTENIMIENTO",
    "fechaInstalacion": "2019-11-02T00:00:00.000Z",
    "createdAt": "2026-01-08T13:22:00.000Z"
  }
]
```

### 4.2 `POST /api/equipos`

Crea un equipo nuevo.

**Cuerpo de la petición**

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `codigo` | string | Sí | Código único del equipo. |
| `nombre` | string | Sí | Nombre descriptivo. |
| `linea` | string | Sí | Línea o área de producción. |
| `ubicacion` | string | Sí | Ubicación física. |
| `estado` | enum | No | Por defecto `OPERATIVO`. |
| `fechaInstalacion` | fecha ISO | No | Fecha de instalación. |

```json
{
  "codigo": "EQ-VNT-003",
  "nombre": "Ventilador de extracción",
  "linea": "Línea 2",
  "ubicacion": "Área de secado",
  "estado": "OPERATIVO",
  "fechaInstalacion": "2023-02-20"
}
```

**Respuesta `201 Created`**

```json
{
  "id": 9,
  "codigo": "EQ-VNT-003",
  "nombre": "Ventilador de extracción",
  "linea": "Línea 2",
  "ubicacion": "Área de secado",
  "estado": "OPERATIVO",
  "fechaInstalacion": "2023-02-20T00:00:00.000Z",
  "createdAt": "2026-03-15T09:10:00.000Z"
}
```

**Errores posibles**

| Código | Caso |
|---|---|
| `400` | Campos obligatorios ausentes o `estado` fuera del enumerado. |
| `409` | `codigo` ya registrado. |

### 4.3 `PUT /api/equipos/:id`

Actualiza los datos de un equipo. Se envían los campos editables; los no enviados conservan su valor.

**Parámetros de ruta:** `id` (entero).

```json
{
  "nombre": "Ventilador de extracción principal",
  "ubicacion": "Área de secado, sector norte",
  "estado": "EN_MANTENIMIENTO"
}
```

**Respuesta `200 OK`**

```json
{
  "id": 9,
  "codigo": "EQ-VNT-003",
  "nombre": "Ventilador de extracción principal",
  "linea": "Línea 2",
  "ubicacion": "Área de secado, sector norte",
  "estado": "EN_MANTENIMIENTO",
  "fechaInstalacion": "2023-02-20T00:00:00.000Z",
  "createdAt": "2026-03-15T09:10:00.000Z"
}
```

**Errores posibles**

| Código | Caso |
|---|---|
| `400` | Tipos o enumerados inválidos. |
| `404` | Equipo no encontrado. |
| `409` | Código duplicado (si se permite modificarlo). |

### 4.4 `DELETE /api/equipos/:id`

Elimina un equipo sin órdenes asociadas.

**Respuesta `204 No Content`** (sin cuerpo).

**Errores posibles**

| Código | Caso |
|---|---|
| `404` | Equipo no encontrado. |
| `409` | El equipo tiene órdenes de mantenimiento asociadas. |

---

## 5. Técnicos

### `GET /api/tecnicos`

Devuelve el catálogo de técnicos. No se define creación ni edición en esta versión del contrato; la carga
inicial se realiza mediante el archivo de datos semilla.

**Respuesta `200 OK`**

```json
[
  {
    "id": 1,
    "nombre": "Ana Giménez",
    "especialidad": "Electricidad",
    "activo": true,
    "createdAt": "2026-01-05T10:00:00.000Z"
  },
  {
    "id": 2,
    "nombre": "Luis Benítez",
    "especialidad": "Mecánica",
    "activo": true,
    "createdAt": "2026-01-05T10:05:00.000Z"
  },
  {
    "id": 3,
    "nombre": "María Ojeda",
    "especialidad": "Instrumentación",
    "activo": false,
    "createdAt": "2026-01-05T10:10:00.000Z"
  }
]
```

---

## 6. Piezas

### `GET /api/piezas`

Devuelve el catálogo de piezas con existencias y costo unitario.

**Respuesta `200 OK`**

```json
[
  {
    "id": 11,
    "codigo": "PZ-ROD-020",
    "nombre": "Rodamiento SKF 6204-2RS",
    "stock": 18,
    "costo": 12.75
  },
  {
    "id": 12,
    "codigo": "PZ-FLT-105",
    "nombre": "Filtro de aceite industrial",
    "stock": 6,
    "costo": 24.4
  }
]
```

---

## 7. Órdenes de mantenimiento

### 7.1 `GET /api/ordenes`

Lista las órdenes registradas y permite combinarlas con filtros opcionales.

**Parámetros de consulta**

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `estado` | enum | No | Filtra por `ABIERTA`, `EN_PROGRESO`, `EN_ESPERA` o `CERRADA`. |
| `tipo` | enum | No | Filtra por `PREVENTIVO`, `CORRECTIVO` o `PREDICTIVO`. |
| `equipoId` | entero | No | Filtra por equipo. |

**Ejemplo de petición**

```http
GET /api/ordenes?estado=EN_PROGRESO&tipo=CORRECTIVO&equipoId=8
```

**Respuesta `200 OK`**

```json
[
  {
    "id": 42,
    "folio": "OM-2026-0042",
    "equipoId": 8,
    "tecnicoId": 2,
    "tipo": "CORRECTIVO",
    "prioridad": "ALTA",
    "estado": "EN_PROGRESO",
    "descripcion": "Fuga en sello mecánico de bomba centrífuga.",
    "fechaSolicitud": "2026-03-12T07:45:00.000Z",
    "fechaInicio": "2026-03-12T09:00:00.000Z",
    "fechaCierre": null,
    "costo": 1250.5,
    "horasTrabajo": 4.5
  }
]
```

**Errores posibles**

| Código | Caso |
|---|---|
| `400` | Valor de filtro fuera del enumerado o `equipoId` no numérico. |

### 7.2 `POST /api/ordenes`

Crea una orden de mantenimiento. El folio se genera automáticamente si no se envía.

**Cuerpo de la petición**

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `equipoId` | entero | Sí | Equipo intervenido. |
| `tecnicoId` | entero | Sí | Técnico responsable. |
| `tipo` | enum | Sí | Tipo de mantenimiento. |
| `prioridad` | enum | Sí | Prioridad de atención. |
| `estado` | enum | No | Por defecto `ABIERTA`. |
| `descripcion` | string | Sí | Detalle del trabajo solicitado. |
| `fechaSolicitud` | fecha ISO | No | Por defecto, fecha actual. |
| `fechaInicio` | fecha ISO | No | Puede establecerse al iniciar. |
| `costo` | número | No | Por defecto `0`. |
| `horasTrabajo` | número | No | Por defecto `0`. |
| `piezas` | arreglo | No | Consumo de piezas: `{ piezaId, cantidad }`. |

```json
{
  "equipoId": 8,
  "tecnicoId": 2,
  "tipo": "CORRECTIVO",
  "prioridad": "ALTA",
  "descripcion": "Fuga en sello mecánico de bomba centrífuga.",
  "fechaSolicitud": "2026-03-12T07:45:00.000Z",
  "piezas": [
    { "piezaId": 11, "cantidad": 2 }
  ]
}
```

**Respuesta `201 Created`**

```json
{
  "id": 42,
  "folio": "OM-2026-0042",
  "equipoId": 8,
  "tecnicoId": 2,
  "tipo": "CORRECTIVO",
  "prioridad": "ALTA",
  "estado": "ABIERTA",
  "descripcion": "Fuga en sello mecánico de bomba centrífuga.",
  "fechaSolicitud": "2026-03-12T07:45:00.000Z",
  "fechaInicio": null,
  "fechaCierre": null,
  "costo": 0,
  "horasTrabajo": 0,
  "piezas": [
    {
      "id": 91,
      "ordenId": 42,
      "piezaId": 11,
      "cantidad": 2
    }
  ]
}
```

**Errores posibles**

| Código | Caso |
|---|---|
| `400` | Campos obligatorios ausentes, enumerados inválidos o `cantidad` menor o igual a cero. |
| `404` | `equipoId`, `tecnicoId` o `piezaId` inexistente. |
| `409` | Stock insuficiente para alguna pieza solicitada. |

### 7.3 `PUT /api/ordenes/:id`

Actualiza una orden existente. Permite modificar datos de seguimiento, costos y piezas. No debe utilizarse
para cambiar el estado; para ello existe el endpoint `PATCH`.

**Parámetros de ruta:** `id` (entero).

```json
{
  "descripcion": "Fuga en sello mecánico; se reemplazó el sello y se verificó alineación.",
  "fechaInicio": "2026-03-12T09:00:00.000Z",
  "horasTrabajo": 4.5,
  "costo": 1250.5,
  "piezas": [
    { "piezaId": 11, "cantidad": 2 }
  ]
}
```

**Respuesta `200 OK`**

```json
{
  "id": 42,
  "folio": "OM-2026-0042",
  "equipoId": 8,
  "tecnicoId": 2,
  "tipo": "CORRECTIVO",
  "prioridad": "ALTA",
  "estado": "EN_PROGRESO",
  "descripcion": "Fuga en sello mecánico; se reemplazó el sello y se verificó alineación.",
  "fechaSolicitud": "2026-03-12T07:45:00.000Z",
  "fechaInicio": "2026-03-12T09:00:00.000Z",
  "fechaCierre": null,
  "costo": 1250.5,
  "horasTrabajo": 4.5,
  "piezas": [
    {
      "id": 91,
      "ordenId": 42,
      "piezaId": 11,
      "cantidad": 2
    }
  ]
}
```

**Errores posibles**

| Código | Caso |
|---|---|
| `400` | Datos inválidos o intento de modificar campos inmutables (`id`, `folio`). |
| `404` | Orden no encontrada. |
| `409` | Consumo de piezas superior al stock disponible. |

### 7.4 `PATCH /api/ordenes/:id/estado`

Cambia el estado de una orden aplicando las transiciones permitidas.

**Parámetros de ruta:** `id` (entero).

**Cuerpo de la petición**

```json
{
  "estado": "EN_PROGRESO"
}
```

**Transiciones permitidas**

| Estado actual | Estados destino válidos |
|---|---|
| `ABIERTA` | `EN_PROGRESO`, `EN_ESPERA` |
| `EN_PROGRESO` | `EN_ESPERA`, `CERRADA` |
| `EN_ESPERA` | `EN_PROGRESO`, `CERRADA` |
| `CERRADA` | Sin transiciones (estado final) |

**Respuesta `200 OK`**

```json
{
  "id": 42,
  "folio": "OM-2026-0042",
  "estado": "EN_PROGRESO",
  "fechaInicio": "2026-03-12T09:00:00.000Z",
  "fechaCierre": null
}
```

Al pasar a `CERRADA`, el servidor registra `fechaCierre` con la fecha y hora de la operación.

**Errores posibles**

| Código | Caso |
|---|---|
| `400` | Estado ausente o fuera del enumerado. |
| `404` | Orden no encontrada. |
| `409` | Transición no permitida desde el estado actual. |

---

## 8. Indicadores (KPIs)

### `GET /api/kpis`

Devuelve un objeto consolidado con los indicadores de mantenimiento. No requiere parámetros.

**Respuesta `200 OK`**

```json
{
  "totalOrdenes": 18,
  "abiertas": 5,
  "enProgreso": 4,
  "cerradas": 9,
  "preventivos": 7,
  "correctivos": 9,
  "predictivos": 2,
  "mttrHoras": 6.4,
  "mtbfDias": 12.5,
  "porcentajePreventivo": 38.89,
  "costoTotal": 48250.5,
  "ordenesPorMes": [
    { "mes": "2026-01", "cantidad": 2 },
    { "mes": "2026-02", "cantidad": 3 },
    { "mes": "2026-03", "cantidad": 4 },
    { "mes": "2026-04", "cantidad": 3 },
    { "mes": "2026-05", "cantidad": 4 },
    { "mes": "2026-06", "cantidad": 2 }
  ],
  "ordenesPorEstado": {
    "ABIERTA": 5,
    "EN_PROGRESO": 4,
    "EN_ESPERA": 0,
    "CERRADA": 9
  },
  "ordenesPorTipo": {
    "PREVENTIVO": 7,
    "CORRECTIVO": 9,
    "PREDICTIVO": 2
  }
}
```

**Notas de cálculo**

| Indicador | Criterio |
|---|---|
| `mttrHoras` | Promedio de `horasTrabajo` de órdenes correctivas en estado `CERRADA`. |
| `mtbfDias` | Días del periodo analizado divididos entre la cantidad de fallos (órdenes correctivas). |
| `porcentajePreventivo` | `preventivos / totalOrdenes × 100`, redondeado a dos decimales. |
| `costoTotal` | Suma de `costo` de todas las órdenes del periodo. |
| `ordenesPorMes` | Agrupación por mes de `fechaSolicitud`, ordenada cronológicamente. |

Si no existen órdenes, los indicadores numéricos se devuelven en `0` y los arreglos vacíos, evitando
divisiones por cero.

---

## 9. Simulación de escenarios

### `POST /api/simulacion`

Compara la operación reactiva contra un programa preventivo. Todos los parámetros son opcionales y tienen valores por defecto; si se omite el cuerpo, el servidor calcula el escenario base.

**Cuerpo de la petición**

| Campo | Tipo | Valor por defecto | Descripción |
|---|---|---|---|
| `equipos` | entero | `10` | Equipos del parque. |
| `horasOperacionAnio` | número | `4000` | Horas de operación al año. |
| `potenciaPromedioKw` | número | `15` | Potencia promedio por equipo. |
| `tarifaKwh` | número | `2.8` | Costo de la electricidad. |
| `factorCo2` | número | `0.431` | kg CO₂ por kWh. |
| `fallasBaseAnio` | número | `60` | Fallas actuales al año. |
| `costoFallo` | número | `18000` | Costo promedio por falla. |
| `horasParadaFalla` | número | `8` | Horas de parada por falla. |
| `costoPreventivo` | número | `3500` | Costo por intervención preventiva. |
| `preventivosBaseAnio` | entero | `24` | Preventivos actuales. |
| `porcentajePreventivo` | número | `60` | Meta de mantenimiento planificado (0 a 95). |
| `ahorroEnergeticoPct` | número | `7` | Ahorro de energía esperado (0 a 50). |
| `reduccionFallasPct` | número | `30` | Reducción de fallas esperada (0 a 90). |

```json
{
  "equipos": 10,
  "horasOperacionAnio": 4000,
  "potenciaPromedioKw": 15,
  "tarifaKwh": 2.8,
  "porcentajePreventivo": 60,
  "ahorroEnergeticoPct": 7,
  "reduccionFallasPct": 30
}
```

**Respuesta `200 OK`**

```json
{
  "reactiva": {
    "consumoKwh": 600000,
    "costoEnergia": 1680000,
    "fallas": 60,
    "costoFallas": 1080000,
    "preventivos": 24,
    "costoPreventivo": 84000,
    "costoTotal": 2844000,
    "emisionesTon": 258.6,
    "horasParada": 480
  },
  "preventiva": {
    "consumoKwh": 558000,
    "costoEnergia": 1562400,
    "fallas": 42,
    "costoFallas": 756000,
    "preventivos": 63,
    "costoPreventivo": 220500,
    "costoTotal": 2538900,
    "emisionesTon": 240.5,
    "horasParada": 336
  },
  "diferencia": {
    "ahorroAnual": 305100,
    "ahorroEnergeticoKwh": 42000,
    "reduccionEmisionesTon": 18.1,
    "reduccionEmisionesPct": 7,
    "reduccionFallasPct": 30,
    "horasParadaEvitadas": 144,
    "roi": 138.4
  }
}
```

**Errores posibles**

| Código | Caso |
|---|---|
| `400` | Parámetro fuera de rango o con tipo incorrecto. |

**Nota sobre el modelo.** Las fórmulas son deterministas y no incluyen aleatoriedad. El resultado sirve para comparar alternativas bajo los mismos supuestos, no para pronosticar la operación real.

---

## 10. Matriz de trazabilidad entre endpoints y modelo

| Endpoint | Entidades involucradas | Operación principal |
|---|---|---|
| `GET /api/equipos` | `Equipo` | Lectura |
| `POST /api/equipos` | `Equipo` | Inserción |
| `PUT /api/equipos/:id` | `Equipo` | Actualización |
| `DELETE /api/equipos/:id` | `Equipo` | Eliminación con verificación de integridad |
| `GET /api/tecnicos` | `Tecnico` | Lectura |
| `GET /api/piezas` | `Pieza` | Lectura |
| `GET /api/ordenes` | `OrdenMantenimiento` | Lectura con filtros |
| `POST /api/ordenes` | `OrdenMantenimiento`, `OrdenPieza` | Inserción transaccional |
| `PUT /api/ordenes/:id` | `OrdenMantenimiento`, `OrdenPieza` | Actualización |
| `PATCH /api/ordenes/:id/estado` | `OrdenMantenimiento` | Actualización de estado |
| `GET /api/kpis` | `OrdenMantenimiento` | Agregación y cálculo |
| `POST /api/simulacion` | Ninguna (cálculo en memoria) | Comparación de escenarios |

---

*Documento de la API del Sistema de Gestión y Optimización de Procesos de Mantenimiento, WEC WCF (TLM).*

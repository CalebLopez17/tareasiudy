# Arquitectura del Sistema

**Proyecto:** Sistema de Gestión y Optimización de Procesos de Mantenimiento para WEC WCF
**Área:** Mantenimiento (TLM)
**Documento:** Arquitectura de software, versión 1.0

---

## 1. Visión general

El sistema es una aplicación web full-stack orientada a centralizar la gestión del mantenimiento industrial
de WEC WCF y a estimar el efecto de distintas estrategias de mantenimiento. Permite registrar equipos, técnicos,
piezas y órdenes de mantenimiento (preventivas, correctivas y predictivas), hacer seguimiento de su ciclo de vida,
calcular indicadores de desempeño (KPIs) y comparar escenarios de operación reactiva y preventiva con un
simulador de consumo energético, emisiones y costos.

La solución se organiza en dos aplicaciones independientes que se comunican mediante una API REST:

| Componente | Responsabilidad | Tecnología principal |
|---|---|---|
| **Cliente (frontend)** | Interfaz de usuario, formularios, tablero de KPIs y visualización de datos | React 18 + Vite + Tailwind CSS + React Query + Recharts |
| **Servidor (backend)** | Reglas de negocio, validación, cálculo de indicadores y exposición de la API | Node.js + Express + Prisma + Zod |
| **Persistencia** | Almacenamiento relacional de la información | SQLite (desarrollo) / PostgreSQL (producción) |

**Actores principales**

| Actor | Uso del sistema |
|---|---|
| Técnico de mantenimiento | Consulta órdenes asignadas, registra avances, horas y piezas utilizadas. |
| Supervisor / planificador | Crea y prioriza órdenes, asigna técnicos y supervisa el cumplimiento. |
| Gerencia de mantenimiento | Analiza KPIs, costos y carga de trabajo para la toma de decisiones. |
| Administrador | Gestiona el catálogo de equipos, técnicos y piezas. |

---

## 2. Arquitectura por capas

El sistema adopta una **arquitectura en capas** con separación de responsabilidades. Cada capa depende
solo de la capa inmediatamente inferior, lo que facilita el mantenimiento, las pruebas y la evolución
del sistema.

```mermaid
flowchart TB
    subgraph C["Capa de presentación (cliente)"]
        UI["Páginas y componentes React"]
        RQ["React Query<br/>(estado del servidor y caché)"]
        CH["Recharts<br/>(gráficos de KPIs)"]
    end

    subgraph A["Capa de aplicación (API REST)"]
        RT["Rutas Express<br/>/api/*"]
        VAL["Validación y contratos<br/>Zod"]
        ERR["Manejo centralizado<br/>de errores"]
    end

    subgraph D["Capa de dominio"]
        SVC["Reglas de negocio<br/>órdenes y estados"]
        KPI["Motor de cálculo<br/>de KPIs"]
    end

    subgraph P["Capa de persistencia"]
        PR["Prisma ORM"]
        DB[("SQLite / PostgreSQL")]
    end

    UI --> RQ
    CH --> RQ
    RQ -->|"HTTP / JSON"| RT
    RT --> VAL
    RT --> SVC
    VAL --> SVC
    SVC --> KPI
    SVC --> PR
    KPI --> PR
    PR --> DB
    RT --> ERR
    ERR -->|"respuesta de error"| RQ
```

| Capa | Contenido | Responsabilidad | No debe contener |
|---|---|---|---|
| Presentación | `client/src/pages`, `client/src/components`, `client/src/api.js` | Renderizar la interfaz, capturar datos del usuario, mostrar estados de carga y error | Lógica de negocio ni acceso directo a la base de datos |
| Aplicación | `server/src/index.js`, `server/src/routes` | Definir rutas, validar entradas, orquestar casos de uso y serializar respuestas | Cálculos de dominio complejos |
| Dominio | Servicios y funciones de cálculo (KPIs, transiciones de estado) | Aplicar reglas del negocio de mantenimiento | Dependencias directas del framework HTTP |
| Persistencia | `server/prisma/schema.prisma`, `Prisma Client` | Traducir operaciones a SQL y mantener la integridad referencial | Reglas de presentación |

---

## 3. Stack tecnológico

| Capa | Tecnología | Versión de referencia | Justificación |
|---|---|---|---|
| Interfaz | React | 18 | Componentes reutilizables y ecosistema maduro. |
| Empaquetado | Vite | 5 | Servidor de desarrollo rápido y compilación optimizada. |
| Estilos | Tailwind CSS | 3 | Diseño responsive con bajo costo de mantenimiento. |
| Estado del servidor | React Query | 5 | Caché, reintentos e invalidación automática tras mutaciones. |
| Gráficos | Recharts | 2 | Componentes declarativos para tableros de KPIs. |
| Servidor | Node.js + Express | 20 / 4 | API ligera, amplia documentación y mismo lenguaje que el cliente. |
| ORM | Prisma | 5 | Esquema tipado, migraciones y consultas seguras. |
| Validación | Zod | 3 | Contratos de entrada explícitos y mensajes de error claros. |
| Base de datos | SQLite | 3 | Persistencia local simple para desarrollo y pruebas. |
| Base de datos | PostgreSQL | 16 | Motor pensado para el entorno de producción, con concurrencia y respaldos. |
| Control de versiones | Git + GitHub | No aplica | Trazabilidad de cambios y trabajo colaborativo. |

---

## 4. Estructura de carpetas

```text
TAREA 1/
├── client/                        # Aplicación frontend (React + Vite)
│   ├── src/
│   │   ├── pages/                 # Vistas: órdenes, equipos, KPIs, etc.
│   │   ├── components/            # Componentes reutilizables (tablas, formularios, tarjetas)
│   │   └── api.js                 # Cliente HTTP centralizado hacia la API REST
│   ├── index.html
│   └── package.json
│
├── server/                        # Aplicación backend (Node.js + Express)
│   ├── src/
│   │   ├── index.js               # Punto de entrada: configuración y arranque del servidor
│   │   └── routes/                # Definición de rutas por recurso (equipos, órdenes, kpis…)
│   ├── prisma/
│   │   ├── schema.prisma          # Modelo de datos y configuración del datasource
│   │   └── seed.js                # Datos iniciales de demostración
│   └── package.json
│
├── docs/                          # Documentación técnica y académica
│   ├── entrega-ia/                # Informe para Inteligencia Artificial I
│   ├── entrega-simulacion/        # Informe para Simulación
│   ├── diagrama-gantt.pdf
│   ├── diagrama-er.pdf
│   ├── arquitectura.md
│   ├── api.md
│   ├── plan-pruebas.md
│   └── alineacion-apn.md
│
└── PROYECTO_IA_I.md / PROYECTO_SIMULACION.md
```

**Convenciones de organización**

- `server/src/routes/` agrupa las rutas por recurso funcional; cada archivo exporta un router de Express.
- `client/src/api.js` concentra la URL base y las funciones de acceso a la API, evitando llamadas `fetch`
  dispersas en los componentes.
- `client/src/components/` contiene piezas de interfaz sin lógica de negocio; `client/src/pages/` compone
  vistas completas y consume los hooks de React Query.
- `docs/` reúne los entregables de diseño; no forma parte del artefacto desplegable.

---

## 5. Modelo de datos

El modelo relacional se compone de cinco entidades y se detalla en `docs/diagrama-er.html`.

| Entidad | Propósito | Relaciones |
|---|---|---|
| `Tecnico` | Personal que atiende las órdenes. | 1:N con `OrdenMantenimiento`. |
| `Equipo` | Activo físico sujeto a mantenimiento. | 1:N con `OrdenMantenimiento`. |
| `OrdenMantenimiento` | Registro central del trabajo de mantenimiento. | N:1 con `Equipo` y `Tecnico`; 1:N con `OrdenPieza`. |
| `Pieza` | Repuesto o insumo utilizado. | 1:N con `OrdenPieza`. |
| `OrdenPieza` | Tabla intermedia que registra cantidades consumidas. | N:1 con `OrdenMantenimiento` y `Pieza`. |

**Estados de una orden**

```text
ABIERTA ──► EN_PROGRESO ──► CERRADA
   │             │
   └────────────►EN_ESPERA ──► EN_PROGRESO
```

Las transiciones se validan en la capa de dominio. `fechaCierre` y el costo consolidado solo se registran
al pasar a `CERRADA`.

---

## 6. Flujo de datos

### 6.1 Ciclo de una petición

1. El usuario interactúa con una página React (por ejemplo, el listado de órdenes).
2. React Query ejecuta una función de `client/src/api.js`, que realiza la petición HTTP a
   `http://localhost:4000/api/...`.
3. Express recibe la solicitud, aplica middleware de CORS, análisis de JSON y registro de peticiones.
4. La ruta correspondiente valida parámetros y cuerpo con Zod. Si la validación falla, responde `400`.
5. La capa de dominio aplica las reglas del negocio (por ejemplo, transición de estado válida).
6. Prisma ejecuta la operación sobre SQLite o PostgreSQL y devuelve el resultado.
7. El servidor serializa la respuesta en JSON con el código HTTP adecuado.
8. React Query almacena el resultado en caché y actualiza la interfaz; tras una mutación invalida las
   consultas afectadas para reflejar los cambios.

```mermaid
sequenceDiagram
    autonumber
    participant U as Usuario
    participant R as React (página)
    participant Q as React Query
    participant A as api.js
    participant E as Express
    participant Z as Zod
    participant D as Dominio / Prisma
    participant B as Base de datos

    U->>R: Acción (crear orden, cambiar estado)
    R->>Q: useMutation / useQuery
    Q->>A: llamada a la función del recurso
    A->>E: HTTP JSON (POST/PUT/PATCH)
    E->>Z: validar cuerpo y parámetros
    alt Datos inválidos
        Z-->>E: error de validación
        E-->>A: 400 con detalle
        A-->>Q: error tipado
        Q-->>R: estado de error
    else Datos válidos
        Z-->>E: datos normalizados
        E->>D: ejecutar caso de uso
        D->>B: consulta / transacción
        B-->>D: resultado
        D-->>E: entidad o indicador
        E-->>A: 200/201 JSON
        A-->>Q: datos
        Q-->>R: caché actualizada
    end
    R-->>U: interfaz actualizada
```

### 6.2 Cálculo de KPIs

El endpoint `GET /api/kpis` consolida la información en una sola respuesta para alimentar el tablero.

| Indicador | Fórmula propuesta | Uso |
|---|---|---|
| `totalOrdenes` | Conteo de órdenes registradas | Volumen de trabajo |
| `abiertas`, `enProgreso`, `cerradas` | Conteo por estado | Carga y avance operativo |
| `preventivos`, `correctivos`, `predictivos` | Conteo por tipo | Composición de la estrategia |
| `mttrHoras` | Promedio de horas de trabajo de órdenes correctivas cerradas | Tiempo medio de reparación |
| `mtbfDias` | Días del periodo / número de fallos | Tiempo medio entre fallos |
| `porcentajePreventivo` | `preventivos / totalOrdenes × 100` | Madurez del mantenimiento |
| `costoTotal` | Suma de `costo` de las órdenes | Impacto económico |
| `ordenesPorMes` | Agrupación por mes de `fechaSolicitud` | Tendencia temporal |
| `ordenesPorEstado` | Agrupación por `estado` | Distribución para gráficos |
| `ordenesPorTipo` | Agrupación por `tipo` | Distribución para gráficos |

### 6.3 Simulación de escenarios

El endpoint `POST /api/simulacion` no consulta la base de datos: recibe los parámetros del escenario y
devuelve dos objetos, uno para la operación reactiva y otro para el programa preventivo. El cálculo se
ejecuta en la capa de dominio con las siguientes relaciones:

```text
consumo = equipos × horasOperacion × potenciaPromedio
emisiones = consumo × factorCo2 / 1000
fallasPreventivas = fallasBase × (1 - reduccionFallas)
costoTotal = costoEnergia + costoFallas + costoPreventivo
ahorro = costoReactivo - costoPreventivo
roi = ahorro / costoProgramaPreventivo × 100
```

Los parámetros se validan con Zod y tienen valores por defecto, de modo que el endpoint puede probarse sin
enviar cuerpo. El módulo se utiliza desde la pantalla `client/src/pages/Simulacion.jsx`. El modelo es
determinista y sus resultados son estimaciones para comparar alternativas.

---

## 7. Decisiones de diseño

| N.º | Decisión | Alternativas consideradas | Justificación |
|---|---|---|---|
| D1 | API REST con recursos nombrados en plural | GraphQL, RPC | Curva de aprendizaje menor, contratos simples y suficiente para el alcance académico. |
| D2 | Monorepositorio con `client/` y `server/` separados | Repositorios independientes | Facilita la entrega, la revisión y el despliegue conjunto. |
| D3 | Prisma como ORM | SQL directo, Sequelize | Esquema declarativo, consultas parametrizadas y migraciones reproducibles. |
| D4 | SQLite en desarrollo y PostgreSQL en producción | Un solo motor en ambos entornos | SQLite simplifica el arranque local; PostgreSQL ofrece concurrencia y robustez en producción. |
| D5 | Zod para validación de entrada | Validación manual, Joi | Tipos explícitos, mensajes claros y reutilización de esquemas. |
| D6 | React Query para el estado del servidor | Redux, Context API | Evita duplicar estado remoto y gestiona caché, reintentos e invalidación. |
| D7 | Cálculo de KPIs en el backend | Cálculo en el cliente | Garantiza una única fuente de verdad y evita divergencias entre pantallas. |
| D8 | Tabla intermedia `OrdenPieza` con atributo `cantidad` | Arreglo embebido en la orden | Respeta la primera forma normal y permite consultar consumo por pieza. |
| D9 | Identificadores numéricos internos y códigos legibles (`codigo`, `folio`) | Solo identificadores numéricos | Los códigos facilitan la comunicación operativa y la trazabilidad. |

---

## 8. Seguridad básica

El diseño contempla controles proporcionales al alcance de un sistema interno de mantenimiento. Se describen
como medidas **previstas**, no como funcionalidades verificadas en producción.

| Control | Implementación propuesta |
|---|---|
| Validación de entrada | Esquemas Zod en cada ruta; rechazo de tipos, longitudes y enumeraciones inválidas. |
| Inyección SQL | Uso exclusivo de Prisma Client con consultas parametrizadas; prohibición de concatenar SQL. |
| Variables sensibles | `DATABASE_URL`, `PORT` y secretos en archivo `.env`, excluido del control de versiones. |
| CORS | Lista blanca de orígenes permitidos; en desarrollo, el origen del servidor de Vite. |
| Cabeceras HTTP | Uso de `helmet` para cabeceras de seguridad y ocultamiento de tecnología. |
| Límite de peticiones | `express-rate-limit` en rutas de escritura para mitigar abuso accidental. |
| Manejo de errores | Middleware central que devuelve mensajes genéricos y evita exponer trazas en producción. |
| Transporte | HTTPS obligatorio en el entorno productivo, provisto por la plataforma de despliegue. |
| Autorización | Esquema de roles previsto (técnico, supervisor, administrador); en la versión inicial se prioriza la autenticación básica. |
| Respaldo | Copias periódicas de la base de datos PostgreSQL y procedimiento de restauración documentado. |

**Riesgos de seguridad identificados**

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Acceso no autorizado a la API | Alteración de órdenes y costos | Autenticación y control de roles antes de exponer el sistema fuera de la red interna. |
| Datos inconsistentes por concurrencia | Duplicidad de folios o piezas negativas | Restricciones únicas y transacciones en las operaciones críticas. |
| Exposición de información en registros | Fuga de datos operativos | Registro sin datos sensibles y rotación de logs. |

---

## 9. Entornos y despliegue

| Entorno | Base de datos | Propósito |
|---|---|---|
| Desarrollo | SQLite (`dev.db`) | Iteración local rápida y pruebas sin infraestructura adicional. |
| Pruebas | SQLite o PostgreSQL efímero | Ejecución automatizada de la suite de pruebas. |
| Producción | PostgreSQL | Operación estable, respaldos y concurrencia. |

**Flujo de despliegue propuesto**

1. Compilación del cliente con Vite (`client/dist`).
2. Ejecución de migraciones de Prisma en la base de datos de destino.
3. Arranque del servidor Express con variables de entorno de producción.
4. Publicación del cliente como sitio estático y configuración del proxy hacia la API.
5. Verificación del endpoint `GET /api/health` como prueba de disponibilidad.
6. Carga opcional de datos iniciales mediante `prisma/seed.js` en entornos de demostración.

---

## 10. Limitaciones y evolución prevista

| Limitación actual del diseño | Evolución propuesta |
|---|---|
| Sin integración real con SCADA o ERP | Adaptadores e importación programada de datos. |
| Autenticación básica | OAuth 2.0 / JWT con roles granulares y auditoría. |
| KPIs calculados bajo demanda | Vistas materializadas o caché para grandes volúmenes. |
| Sin notificaciones automáticas | Alertas por correo o mensajería para órdenes críticas y stock mínimo. |
| Un solo sitio físico | Modelo multiplanta con segmentación por ubicación. |

---

*Documento de arquitectura del Sistema de Gestión y Optimización de Procesos de Mantenimiento, WEC WCF (TLM).*

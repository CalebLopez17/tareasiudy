# Simulador de Gestión de Mantenimiento - WEC WCF

Aplicación web para la gestión de órdenes de mantenimiento del área TLM de WEC WCF. Permite registrar órdenes de trabajo, asignar técnicos, dar seguimiento al estado, administrar equipos y consultar indicadores como MTTR, MTBF, porcentaje de mantenimiento preventivo y costo acumulado. Incluye un simulador que compara la operación reactiva contra un programa preventivo y estima el ahorro de energía, las emisiones de CO₂ y el costo anual de cada escenario.

El proyecto se entrega en dos versiones académicas, con la misma base de código:

| Entrega | Materia | Documento | Informe |
|---|---|---|---|
| 1 | Inteligencia Artificial I | `PROYECTO_IA_I.md` | `docs/entrega-ia/informe-ia.pdf` |
| 2 | Simulación | `PROYECTO_SIMULACION.md` | `docs/entrega-simulacion/informe-simulacion.pdf` |

La segunda versión incorpora el simulador de escenarios y la alineación con el problema de atención nacional de cambio climático y contaminación.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Interfaz | React 18, Vite, Tailwind CSS, React Query y Recharts |
| Servidor | Node.js, Express, Prisma y Zod |
| Base de datos | SQLite en desarrollo, PostgreSQL en producción |
| Control de versiones | Git |

## Requisitos

- Node.js 18 o superior (el proyecto se probó con Node 26)
- npm 9 o superior

## Instalación y ejecución

Desde la carpeta raíz:

```bash
# Instala dependencias, crea la base de datos y carga los datos de ejemplo
npm run setup

# Levanta el servidor y la interfaz al mismo tiempo
npm run dev
```

Después abre http://localhost:5173 en el navegador.

- Interfaz: http://localhost:5173
- API: http://localhost:4000/api
- Estado del servicio: http://localhost:4000/api/health

Si se prefiere ejecutar cada parte por separado:

```bash
# Terminal 1
cd server
npm install
npx prisma generate
npx prisma db push
node prisma/seed.js
npm run dev

# Terminal 2
cd client
npm install
npm run dev
```

Para compilar la versión de producción de la interfaz: `npm run build` (genera `client/dist`).

### Regenerar los informes

1. Los datos de cada portada están en `docs/datos-ia.json` y `docs/datos-simulacion.json`.
2. Se ejecuta `npm run informe`, que genera los PDF y DOCX en `docs/entrega-ia/` y `docs/entrega-simulacion/`.

## Estructura del proyecto

```
.
├── PROYECTO_IA_I.md                     # Documento académico para IA I
├── PROYECTO_SIMULACION.md               # Documento académico para Simulación
├── README.md
├── package.json                        # Scripts generales
├── server/
│   ├── prisma/
│   │   ├── schema.prisma               # Modelo de datos
│   │   └── seed.js                     # Datos de ejemplo
│   ├── src/
│   │   ├── index.js                    # Arranque de Express
│   │   ├── db.js                       # Cliente de Prisma
│   │   └── routes/                     # equipos, tecnicos, piezas, ordenes, kpis
│   └── .env                            # DATABASE_URL y PORT
├── client/
│   ├── src/
│   │   ├── components/                 # Layout, Badge, StatCard, Feedback
│   │   ├── pages/                      # Dashboard, Ordenes, Equipos, Tecnicos, Simulacion
│   │   ├── lib/format.js
│   │   ├── api.js
│   │   └── App.jsx / main.jsx
│   └── vite.config.js                  # Proxy /api hacia el puerto 4000
└── docs/                               # Documentación y entregables
```

## Modelo de datos

- **Tecnico**: nombre, especialidad (Electricidad, Mecánica o Instrumentación) y estado.
- **Equipo**: código, nombre, línea, ubicación, estado y fecha de instalación.
- **OrdenMantenimiento**: folio, equipo, técnico, tipo (preventivo, correctivo o predictivo), prioridad, estado, fechas, costo y horas de trabajo.
- **Pieza** y **OrdenPieza**: repuestos y consumo por orden.

## API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Estado del servicio |
| GET | `/api/kpis` | Indicadores y series para el tablero |
| GET | `/api/equipos` | Lista de equipos |
| POST | `/api/equipos` | Crea un equipo |
| PUT | `/api/equipos/:id` | Actualiza un equipo |
| DELETE | `/api/equipos/:id` | Elimina un equipo |
| GET | `/api/tecnicos` | Lista de técnicos |
| GET | `/api/piezas` | Lista de repuestos |
| GET | `/api/ordenes?estado=&tipo=` | Órdenes con filtros |
| POST | `/api/ordenes` | Crea una orden y genera el folio |
| PUT | `/api/ordenes/:id` | Actualiza una orden |
| PATCH | `/api/ordenes/:id/estado` | Cambia el estado de una orden |
| DELETE | `/api/ordenes/:id` | Elimina una orden |
| POST | `/api/simulacion` | Compara los escenarios reactivo y preventivo |

## Indicadores calculados

- **MTTR**: promedio de horas de trabajo de las órdenes correctivas cerradas.
- **MTBF**: tiempo promedio entre fallas por equipo, expresado en días.
- **Porcentaje preventivo**: proporción de órdenes preventivas sobre el total.
- **Costo acumulado**: suma de los costos de las órdenes.
- **Series**: órdenes por mes, por estado y por tipo.

## Base de datos

Por defecto se utiliza SQLite, con el archivo `server/prisma/dev.db`. No requiere instalar un servidor adicional.

Para usar PostgreSQL:

1. En `server/prisma/schema.prisma` cambiar `provider = "sqlite"` por `provider = "postgresql"`.
2. En `server/.env` ajustar `DATABASE_URL="postgresql://usuario:clave@host:5432/wecwcf"`.
3. Ejecutar `npx prisma db push` y después `node prisma/seed.js`.

## Notas

- La versión actual no incluye autenticación. Para un entorno real se recomienda agregar usuarios, roles y tokens JWT.
- Los datos del archivo semilla son ficticios y se generan de forma determinista para que las pruebas sean reproducibles.
- El repositorio no contiene contraseñas ni datos reales de la empresa.

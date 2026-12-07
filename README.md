# Sistema de Gestión y Optimización de Procesos de Mantenimiento — WEC WCF

Aplicación web full-stack para la gestión de órdenes de mantenimiento del área **TLM de WEC WCF**. Permite registrar órdenes de trabajo, asignar técnicos, dar seguimiento al estado, administrar equipos y visualizar indicadores clave (MTTR, MTBF, porcentaje de mantenimiento preventivo, costos).

> Proyecto académico de Ingeniería en Sistemas y Diseño de Software. La documentación académica completa (capítulos 1 a 4) está en `PROYECTO_COMPLETO_ESTRUCTURADO.md`.

---

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | React 18 + Vite + Tailwind CSS + React Query + Recharts |
| Backend | Node.js + Express + Prisma ORM + Zod |
| Base de datos | SQLite (desarrollo) / PostgreSQL (producción) |
| Control de versiones | Git |

---

## Requisitos

- Node.js 18 o superior (probado con Node 26)
- npm 9 o superior

---

## Instalación y ejecución

Desde la raíz del proyecto:

```bash
# 1. Instalar dependencias, crear la base de datos y cargar datos de ejemplo
npm run setup

# 2. Levantar backend y frontend a la vez
npm run dev
```

Luego abre **http://localhost:5173** en el navegador.

- Frontend: http://localhost:5173
- API: http://localhost:4000/api
- Salud de la API: http://localhost:4000/api/health

Si prefieres ejecutarlos por separado:

```bash
# Terminal 1
cd server
npm install
npx prisma generate
npx prisma db push
node prisma/seed.js
npm run dev      # API en :4000

# Terminal 2
cd client
npm install
npm run dev      # UI en :5173
```

Para compilar el frontend de producción: `npm run build` (genera `client/dist`).

### Regenerar el informe (PDF / Word / HTML)

1. Edita tus datos en `docs/datos-personales.json`.
2. Ejecuta `npm run informe` (regenera `docs/informe-final.docx`, `.html`, `.pdf` y los PDF de los diagramas).

---

## Estructura del proyecto

```
.
├── PROYECTO_COMPLETO_ESTRUCTURADO.md   # Documento académico (capítulos 1-4)
├── README.md
├── package.json                        # Scripts raíz (setup, dev, seed, build)
├── server/
│   ├── prisma/
│   │   ├── schema.prisma               # Modelo de datos
│   │   └── seed.js                     # Datos de ejemplo deterministas
│   ├── src/
│   │   ├── index.js                    # Arranque de Express
│   │   ├── db.js                       # Cliente Prisma
│   │   └── routes/                     # equipos, tecnicos, piezas, ordenes, kpis
│   └── .env                            # DATABASE_URL y PORT
├── client/
│   ├── src/
│   │   ├── components/                 # Layout, Badge, StatCard, Feedback
│   │   ├── pages/                      # Dashboard, Ordenes, Equipos, Tecnicos
│   │   ├── lib/format.js
│   │   ├── api.js
│   │   └── App.jsx / main.jsx
│   └── vite.config.js                  # Proxy /api -> :4000
└── docs/                               # Entregables documentales del proyecto
```

---

## Modelo de datos

- **Tecnico**: nombre, especialidad (Electricidad / Mecánica / Instrumentación), activo.
- **Equipo**: código, nombre, línea, ubicación, estado, fecha de instalación.
- **OrdenMantenimiento**: folio, equipo, técnico, tipo (PREVENTIVO / CORRECTIVO / PREDICTIVO), prioridad, estado, fechas, costo, horas de trabajo.
- **Pieza** y **OrdenPieza**: repuestos y su consumo por orden.

---

## API REST

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/health` | Estado del servicio |
| GET | `/api/kpis` | Indicadores: MTTR, MTBF, % preventivo, costos, series |
| GET | `/api/equipos` | Lista de equipos |
| POST | `/api/equipos` | Crea un equipo |
| PUT | `/api/equipos/:id` | Actualiza un equipo |
| DELETE | `/api/equipos/:id` | Elimina un equipo |
| GET | `/api/tecnicos` | Lista de técnicos |
| GET | `/api/piezas` | Lista de repuestos |
| GET | `/api/ordenes?estado=&tipo=` | Órdenes con filtros |
| POST | `/api/ordenes` | Crea una orden (folio automático) |
| PUT | `/api/ordenes/:id` | Actualiza una orden |
| PATCH | `/api/ordenes/:id/estado` | Cambia el estado (ABIERTA, EN_PROGRESO, EN_ESPERA, CERRADA) |
| DELETE | `/api/ordenes/:id` | Elimina una orden |

---

## KPIs calculados

- **MTTR**: tiempo medio de reparación de las órdenes correctivas cerradas (horas).
- **MTBF**: tiempo medio entre fallos por equipo (días).
- **% Preventivo**: proporción de órdenes preventivas sobre el total.
- **Costo acumulado**: suma de costos de las órdenes.
- Series: órdenes por mes (últimos 6 meses), por estado y por tipo.

---

## Base de datos

Por defecto se usa **SQLite** (archivo `server/prisma/dev.db`), sin necesidad de instalar un servidor.

Para migrar a **PostgreSQL**:

1. En `server/prisma/schema.prisma` cambia `provider = "sqlite"` por `provider = "postgresql"`.
2. En `server/.env` ajusta `DATABASE_URL="postgresql://usuario:clave@host:5432/wecwcf"`.
3. Ejecuta `npx prisma db push` y `node prisma/seed.js`.

---

## Qué hizo el agente (y qué queda para ti)

**Hecho:** instalación de Node.js y Git, estructura del proyecto, backend con API y KPIs, base de datos con 84 órdenes de ejemplo, frontend con 4 pantallas, build de producción verificado y pruebas E2E (crear orden y cambiar estado) en el navegador.

**Pendiente para ti (requiere tu cuenta/decisiones):**
1. Crear el repositorio en GitHub y hacer `git push` (el repo local ya está inicializado con un commit).
2. Personalizar datos reales de WEC WCF (equipos, técnicos, tiempos) si lo deseas.
3. Revisar y firmar la documentación académica (`PROYECTO_COMPLETO_ESTRUCTURADO.md`).
4. Entregar en la plataforma de tu universidad.

---

## Notas

- La autenticación es básica/ausente en esta versión; para producción se recomienda OAuth2/JWT.
- Los datos del seed son ficticios y deterministas, pensados para demostración y evaluación académica.

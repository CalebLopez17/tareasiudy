# Lista de verificación para la entrega

**Proyecto:** Simulador de Gestión de Mantenimiento para Reducir el Consumo Energético en WEC WCF
**Fecha:** Diciembre de 2026

## 1. Archivos que se entregan

| Archivo | Formato | Contenido |
|---|---|---|
| `docs/informe-final.pdf` | PDF | Informe completo con portada, índice, capítulos 1 a 4 y anexo de evidencias. Es el archivo principal para subir a la plataforma. |
| `docs/informe-final.docx` | Word | La misma información en formato editable. |
| `docs/informe-final.html` | HTML | Versión web del informe. |
| `docs/diagrama-gantt.pdf` y `.html` | PDF y HTML | Diagrama de Gantt del proyecto. |
| `docs/diagrama-er.pdf` y `.html` | PDF y HTML | Diagrama entidad-relación. |
| `docs/arquitectura.md` | Markdown | Descripción de la arquitectura del sistema. |
| `docs/api.md` | Markdown | Documentación de la API. |
| `docs/plan-pruebas.md` | Markdown | Plan de pruebas. |
| `docs/alineacion-apn.md` | Markdown | Relación del proyecto con los problemas de atención nacional. |
| `PROYECTO_COMPLETO_ESTRUCTURADO.md` | Markdown | Documento fuente de los capítulos 1 a 4. |
| `server/` y `client/` | Código | Sistema funcional. |
| `docs/img/` | Imágenes | Capturas utilizadas en el informe. |

## 2. Pasos para cerrar la entrega

### Paso 1. Revisar los datos de la portada

Los datos ya están colocados en `docs/datos-personales.json`. Si necesitan algún ajuste, se edita ese archivo y se ejecuta:

```bash
npm run informe
```

Con eso se regeneran el PDF, el Word y los diagramas.

### Paso 2. Revisar el contenido

Antes de entregar conviene leer el informe y verificar que:

- El nombre del proyecto coincide con el que solicitó el docente.
- La retrospectiva del capítulo 4.4 refleja la experiencia real.
- El formato cumple con lo que pide la materia (PDF, Word o ambos).

### Paso 3. Subir el repositorio a GitHub

El repositorio ya está creado en https://github.com/CalebLopez17/tareasiudy. Para actualizarlo después de cualquier cambio:

```bash
git add -A
git commit -m "Descripción del cambio"
git push
```

### Paso 4. Entregar en la plataforma de la universidad

Subir el archivo `docs/informe-final.pdf` y, si se solicita, la dirección del repositorio y los archivos editables.

## 3. Cómo ejecutar el sistema

```bash
npm run setup   # solo la primera vez
npm run dev     # abre http://localhost:5173
```

## 4. Datos y credenciales

- No se utilizan credenciales reales.
- La base de datos contiene datos ficticios para demostración.
- El repositorio no incluye contraseñas ni información confidencial de la empresa.

## 5. Estado del proyecto

- [x] Análisis del proceso y definición de requisitos.
- [x] Diseño de la base de datos y de la arquitectura.
- [x] Desarrollo del backend con API y cálculo de indicadores.
- [x] Desarrollo del frontend con cinco pantallas.
- [x] Módulo de simulación de escenarios reactivo y preventivo.
- [x] Estimación de ahorro energético y emisiones de CO₂.
- [x] Carga de datos de ejemplo.
- [x] Pruebas funcionales y corrección de errores.
- [x] Documento académico completo.
- [x] Informe en PDF, Word y HTML.
- [x] Diagramas de Gantt y entidad-relación.
- [x] Repositorio en GitHub.
- [ ] Revisión final del contenido.
- [ ] Entrega en la plataforma de la universidad.

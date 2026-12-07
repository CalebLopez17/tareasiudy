# Checklist de entrega — Sistema de Mantenimiento WEC WCF

**Fecha de generación:** Diciembre de 2026
**Estado del proyecto:** desarrollo y documentación completados. Solo faltan pasos que requieren tu cuenta o tus datos personales.

---

## 1. Entregables generados (listos)

| Archivo | Formato | Uso |
|---|---|---|
| `docs/informe-final.pdf` | PDF | Informe académico completo (portada, índice, 4 capítulos, anexo de evidencias). **Recomendado para entregar.** |
| `docs/informe-final.docx` | Word | Misma información, editable. |
| `docs/informe-final.html` | HTML | Versión web del informe. |
| `docs/diagrama-gantt.pdf` / `.html` | PDF/HTML | Diagrama de Gantt del proyecto. |
| `docs/diagrama-er.pdf` / `.html` | PDF/HTML | Diagrama entidad-relación. |
| `docs/arquitectura.md` | Markdown | Documento de arquitectura. |
| `docs/api.md` | Markdown | Documentación de la API. |
| `docs/plan-pruebas.md` | Markdown | Plan de pruebas. |
| `docs/alineacion-apn.md` | Markdown | Alineación con Problemas de Atención Nacional. |
| `PROYECTO_COMPLETO_ESTRUCTURADO.md` | Markdown | Documento fuente de los capítulos 1–4. |
| `server/`, `client/` | Código | Sistema funcional (API + interfaz web). |
| `docs/img/` | Imágenes | Capturas del sistema y diagramas usados en el informe. |

---

## 2. Lo que SOLO TÚ puedes hacer

### Paso 1 — Completar tus datos personales (5 minutos)
Abre `docs/datos-personales.json` y reemplaza los valores entre corchetes:

```json
{
  "nombre": "Tu Nombre Completo",
  "matricula": "Tu matrícula",
  "materia": "Nombre de la materia",
  "docente": "Nombre del docente",
  "fecha": "Diciembre de 2026"
}
```

Luego, desde la raíz del proyecto, ejecuta:

```bash
npm run informe
```

Eso regenera automáticamente el DOCX, el PDF y los diagramas ya con tu portada. (Si no puedes ejecutarlo, edita el `.docx` directamente en Word y exporta el PDF desde Word.)

### Paso 2 — Crear el repositorio en GitHub y subir el código
Necesita tu cuenta de GitHub:

1. Entra a https://github.com/new y crea un repositorio **vacío** (sin README ni .gitignore). Copia la URL.
2. En la raíz del proyecto ejecuta:

```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git branch -M main
git push -u origin main
```

> El repositorio local ya está inicializado con un commit. Solo falta el remoto y el push.

### Paso 3 — Entregar en la plataforma de tu universidad
Sube el `docs/informe-final.pdf` (y, si la rúbrica lo pide, el enlace del repositorio de GitHub y los archivos `.docx`/`.md`). Esto requiere tus credenciales institucionales.

### Paso 4 — Revisión final (opcional pero recomendada)
- Verifica que el nombre del proyecto y el problema coincidan con lo que pidió tu docente.
- Revisa la retrospectiva (Capítulo 4.4) y ajústala a tu experiencia real.
- Confirma el formato exigido (PDF, Word, ambos) y el límite de tamaño.

---

## 3. Cómo ejecutar el sistema (si necesitas demostrarlo)

```bash
npm run setup   # solo la primera vez: instala y crea la base de datos
npm run dev     # abre http://localhost:5173
```

Requisitos en esta máquina: ya están instalados Node.js, Git y Pandoc. En otra máquina necesitarías Node.js (`npm run setup`) y, para regenerar el informe, Pandoc y Edge/Chrome.

---

## 4. Credenciales y datos
- No se usan credenciales reales.
- La base de datos contiene datos ficticios deterministas (84 órdenes) para demostración.
- El repositorio no incluye contraseñas ni secretos.

---

## 5. Resumen de cumplimiento
- [x] Instalación de herramientas (Node.js, Git, Pandoc).
- [x] Backend funcional con API REST y KPIs.
- [x] Base de datos con datos de ejemplo.
- [x] Frontend con 4 pantallas y build verificado.
- [x] Pruebas E2E (crear orden y cambiar estado).
- [x] Documento académico completo con portada e índice.
- [x] Informe en PDF, Word y HTML con anexo de evidencias.
- [x] Diagramas de Gantt y ER en HTML y PDF.
- [x] Repositorio Git local con commit.
- [ ] Datos personales en la portada (tu paso 1).
- [ ] Push a GitHub (tu paso 2).
- [ ] Entrega en la plataforma (tu paso 3).

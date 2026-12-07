# Lista de verificación para la entrega

**Alumno:** CALEB LOPEZ CASTRO, matrícula 2303010581
**Fecha:** 07/12/2026

El proyecto se entrega en dos materias. Cada una tiene su propio informe, portada y archivo ZIP.

| Materia | Informe para subir | ZIP completo |
|---|---|---|
| Inteligencia Artificial I | `docs/entrega-ia/informe-ia.pdf` | `Entrega_IA_I.zip` |
| Simulación | `docs/entrega-simulacion/informe-simulacion.pdf` | `Entrega_SIMULACION.zip` |

## 1. Contenido de cada entrega

### Entrega de Inteligencia Artificial I

- **Informe:** `docs/entrega-ia/informe-ia.pdf` y `.docx`
- **Documento fuente:** `PROYECTO_IA_I.md`
- **Tema:** sistema de gestión y optimización de procesos de mantenimiento para WEC WCF.
- **ZIP:** `Entrega_IA_I.zip` (código, informe, documentación técnica y diagramas).

### Entrega de Simulación

- **Informe:** `docs/entrega-simulacion/informe-simulacion.pdf` y `.docx`
- **Documento fuente:** `PROYECTO_SIMULACION.md`
- **Tema:** simulador de estrategias de mantenimiento para reducir el consumo energético, alineado al problema de atención nacional de cambio climático y contaminación.
- **ZIP:** `Entrega_SIMULACION.zip` (código, informe, documentación técnica, alineación con el APN y diagramas).

## 2. Antes de subir

1. Abrir el PDF de cada materia y verificar que la portada tenga la materia correcta:
   - IA I: **INTELIGENCIA ARTIFICIAL I**
   - Simulación: **SIMULACIÓN**
2. Revisar que el nombre y la matrícula coincidan.
3. Confirmar el formato que pide cada docente (PDF, Word o ambos).

## 3. Cómo ejecutar el sistema

```bash
npm run setup   # solo la primera vez
npm run dev     # abre http://localhost:5173
```

La pantalla **Simulador** solo se utiliza en la entrega de Simulación. En la de IA I se usan el tablero, las órdenes, los equipos y los técnicos.

## 4. Cómo regenerar los informes

Los datos de cada portada están en `docs/datos-ia.json` y `docs/datos-simulacion.json`. Después de editarlos:

```bash
npm run informe
```

Se generan los cuatro archivos (PDF y DOCX de cada materia).

## 5. Estado del proyecto

- [x] Backend con API, base de datos e indicadores.
- [x] Frontend con cinco pantallas.
- [x] Módulo de simulación de escenarios.
- [x] Informe de Inteligencia Artificial I.
- [x] Informe de Simulación.
- [x] Diagramas de Gantt y entidad-relación.
- [x] Repositorio en GitHub.
- [ ] Subir el informe de IA I a la plataforma.
- [ ] Subir el informe de Simulación a la plataforma.

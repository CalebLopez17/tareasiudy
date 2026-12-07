import { Router } from 'express';
import { z } from 'zod';

const router = Router();

const simSchema = z.object({
  equipos: z.number().int().positive().max(500).default(10),
  horasOperacionAnio: z.number().positive().max(8760).default(4000),
  potenciaPromedioKw: z.number().positive().max(5000).default(15),
  tarifaKwh: z.number().positive().max(100).default(2.8),
  factorCo2: z.number().positive().max(2).default(0.431),
  fallasBaseAnio: z.number().nonnegative().max(5000).default(60),
  costoFallo: z.number().nonnegative().max(10000000).default(18000),
  horasParadaFalla: z.number().nonnegative().max(720).default(8),
  costoPreventivo: z.number().nonnegative().max(1000000).default(3500),
  preventivosBaseAnio: z.number().int().nonnegative().max(5000).default(24),
  porcentajePreventivo: z.number().min(0).max(95).default(60),
  ahorroEnergeticoPct: z.number().min(0).max(50).default(7),
  reduccionFallasPct: z.number().min(0).max(90).default(30),
});

function redondear(n, dec = 2) {
  const f = 10 ** dec;
  return Math.round(n * f) / f;
}

// Simula dos estrategias de mantenimiento sobre el mismo parque de equipos:
// 1) Reactiva (situación actual): se interviene cuando el equipo falla.
// 2) Preventiva (escenario propuesto): se ejecuta un programa planificado.
// La diferencia en consumo eléctrico, fallas y costo permite estimar el
// beneficio ambiental y económico de la estrategia preventiva.
router.post('/', (req, res, next) => {
  try {
    const p = simSchema.parse(req.body);

    const consumoBaseKwh = p.equipos * p.horasOperacionAnio * p.potenciaPromedioKw;
    const costoEnergiaBase = consumoBaseKwh * p.tarifaKwh;
    const costoFallasBase = p.fallasBaseAnio * p.costoFallo;
    const costoPreventivoBase = p.preventivosBaseAnio * p.costoPreventivo;
    const costoTotalBase = costoEnergiaBase + costoFallasBase + costoPreventivoBase;
    const emisionesBaseTon = (consumoBaseKwh * p.factorCo2) / 1000;
    const horasParadaBase = p.fallasBaseAnio * p.horasParadaFalla;

    const consumoSimKwh = consumoBaseKwh * (1 - p.ahorroEnergeticoPct / 100);
    const costoEnergiaSim = consumoSimKwh * p.tarifaKwh;
    const fallasSim = p.fallasBaseAnio * (1 - p.reduccionFallasPct / 100);
    const costoFallasSim = fallasSim * p.costoFallo;
    // Intervenciones preventivas necesarias para sostener el porcentaje meta
    // dentro del total de atenciones (preventivas + correctivas).
    const proporcion = p.porcentajePreventivo / 100;
    const preventivosSim = proporcion < 1 ? Math.round((fallasSim * proporcion) / (1 - proporcion)) : 0;
    const costoPreventivoSim = preventivosSim * p.costoPreventivo;
    const costoTotalSim = costoEnergiaSim + costoFallasSim + costoPreventivoSim;
    const emisionesSimTon = (consumoSimKwh * p.factorCo2) / 1000;
    const horasParadaSim = fallasSim * p.horasParadaFalla;

    const ahorroAnual = costoTotalBase - costoTotalSim;
    const roi = costoPreventivoSim > 0 ? (ahorroAnual / costoPreventivoSim) * 100 : 0;

    res.json({
      supuestos: {
        equipos: p.equipos,
        horasOperacionAnio: p.horasOperacionAnio,
        potenciaPromedioKw: p.potenciaPromedioKw,
        tarifaKwh: p.tarifaKwh,
        factorCo2: p.factorCo2,
        costoFallo: p.costoFallo,
        costoPreventivo: p.costoPreventivo,
        porcentajePreventivo: p.porcentajePreventivo,
        ahorroEnergeticoPct: p.ahorroEnergeticoPct,
        reduccionFallasPct: p.reduccionFallasPct,
      },
      reactiva: {
        consumoKwh: redondear(consumoBaseKwh, 0),
        costoEnergia: redondear(costoEnergiaBase, 2),
        fallas: redondear(p.fallasBaseAnio, 0),
        costoFallas: redondear(costoFallasBase, 2),
        preventivos: p.preventivosBaseAnio,
        costoPreventivo: redondear(costoPreventivoBase, 2),
        costoTotal: redondear(costoTotalBase, 2),
        emisionesTon: redondear(emisionesBaseTon, 2),
        horasParada: redondear(horasParadaBase, 0),
      },
      preventiva: {
        consumoKwh: redondear(consumoSimKwh, 0),
        costoEnergia: redondear(costoEnergiaSim, 2),
        fallas: redondear(fallasSim, 0),
        costoFallas: redondear(costoFallasSim, 2),
        preventivos: preventivosSim,
        costoPreventivo: redondear(costoPreventivoSim, 2),
        costoTotal: redondear(costoTotalSim, 2),
        emisionesTon: redondear(emisionesSimTon, 2),
        horasParada: redondear(horasParadaSim, 0),
      },
      diferencia: {
        ahorroAnual: redondear(ahorroAnual, 2),
        ahorroEnergeticoKwh: redondear(consumoBaseKwh - consumoSimKwh, 0),
        reduccionEmisionesTon: redondear(emisionesBaseTon - emisionesSimTon, 2),
        reduccionEmisionesPct: redondear(
          emisionesBaseTon > 0 ? ((emisionesBaseTon - emisionesSimTon) / emisionesBaseTon) * 100 : 0,
          1
        ),
        reduccionFallasPct: redondear(
          p.fallasBaseAnio > 0 ? ((p.fallasBaseAnio - fallasSim) / p.fallasBaseAnio) * 100 : 0,
          1
        ),
        horasParadaEvitadas: redondear(horasParadaBase - horasParadaSim, 0),
        roi: redondear(roi, 1),
      },
    });
  } catch (e) { next(e); }
});

export default router;

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { simularMantenimiento } from '../api.js';
import StatCard from '../components/StatCard.jsx';
import { ErrorBox } from '../components/Feedback.jsx';
import { fmtMoney, fmtNum } from '../lib/format.js';

const VALORES_INICIALES = {
  equipos: 10,
  horasOperacionAnio: 4000,
  potenciaPromedioKw: 15,
  tarifaKwh: 2.8,
  factorCo2: 0.431,
  fallasBaseAnio: 60,
  costoFallo: 18000,
  horasParadaFalla: 8,
  costoPreventivo: 3500,
  preventivosBaseAnio: 24,
  porcentajePreventivo: 60,
  ahorroEnergeticoPct: 7,
  reduccionFallasPct: 30,
};

const CAMPOS = [
  { name: 'equipos', label: 'Equipos en el parque', suffix: 'equipos' },
  { name: 'horasOperacionAnio', label: 'Horas de operación al año', suffix: 'h' },
  { name: 'potenciaPromedioKw', label: 'Potencia promedio por equipo', suffix: 'kW' },
  { name: 'tarifaKwh', label: 'Tarifa eléctrica', suffix: '$/kWh' },
  { name: 'factorCo2', label: 'Factor de emisión', suffix: 'kg CO₂/kWh' },
  { name: 'fallasBaseAnio', label: 'Fallas al año (situación actual)', suffix: 'fallas' },
  { name: 'costoFallo', label: 'Costo promedio por falla', suffix: '$' },
  { name: 'horasParadaFalla', label: 'Horas de parada por falla', suffix: 'h' },
  { name: 'costoPreventivo', label: 'Costo por intervención preventiva', suffix: '$' },
  { name: 'preventivosBaseAnio', label: 'Preventivos actuales al año', suffix: 'órdenes' },
  { name: 'porcentajePreventivo', label: 'Meta de mantenimiento preventivo', suffix: '%' },
  { name: 'ahorroEnergeticoPct', label: 'Ahorro energético por equipo atendido', suffix: '%' },
  { name: 'reduccionFallasPct', label: 'Reducción esperada de fallas', suffix: '%' },
];

export default function Simulacion() {
  const [form, setForm] = useState(VALORES_INICIALES);
  const simular = useMutation({ mutationFn: simularMantenimiento });

  const cambiar = (name, value) => setForm((prev) => ({ ...prev, [name]: Number(value) }));

  const enviar = (e) => {
    e.preventDefault();
    simular.mutate(form);
  };

  const r = simular.data;

  const datosGrafica = r
    ? [
        { concepto: 'Costo total', Reactiva: r.reactiva.costoTotal, Preventiva: r.preventiva.costoTotal },
        { concepto: 'Costo de fallas', Reactiva: r.reactiva.costoFallas, Preventiva: r.preventiva.costoFallas },
        { concepto: 'Costo energético', Reactiva: r.reactiva.costoEnergia, Preventiva: r.preventiva.costoEnergia },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Simulador de estrategias de mantenimiento</h2>
        <p className="text-sm text-slate-500">
          Compara la operación reactiva actual contra un programa preventivo. El modelo estima consumo
          eléctrico, emisiones de CO₂, fallas y costo anual para el mismo parque de equipos.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <form onSubmit={enviar} className="card space-y-3 p-4 lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-700">Parámetros del escenario</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {CAMPOS.map((campo) => (
              <div key={campo.name}>
                <label className="mb-1 block text-xs font-medium text-slate-500">
                  {campo.label}
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    step="any"
                    min="0"
                    className="input"
                    value={form[campo.name]}
                    onChange={(e) => cambiar(campo.name, e.target.value)}
                  />
                  <span className="whitespace-nowrap text-xs text-slate-400">{campo.suffix}</span>
                </div>
              </div>
            ))}
          </div>
          <button type="submit" className="btn-primary w-full" disabled={simular.isPending}>
            {simular.isPending ? 'Calculando...' : 'Ejecutar simulación'}
          </button>
          <p className="text-xs text-slate-400">
            Los valores iniciales corresponden a un parque de 10 equipos con 4 000 horas de operación al
            año. Se pueden ajustar a los datos del área.
          </p>
        </form>

        <div className="space-y-4 lg:col-span-3">
          {simular.isError && <ErrorBox error={simular.error} />}

          {!r && !simular.isError && (
            <div className="card flex h-full min-h-[280px] items-center justify-center p-6 text-center text-sm text-slate-500">
              Configura los parámetros y presiona «Ejecutar simulación» para comparar los dos escenarios.
            </div>
          )}

          {r && (
            <>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  label="Ahorro anual"
                  value={fmtMoney(r.diferencia.ahorroAnual)}
                  hint="Diferencia de costo total"
                />
                <StatCard
                  label="Emisiones evitadas"
                  value={fmtNum(r.diferencia.reduccionEmisionesTon, 1)}
                  suffix="t CO₂"
                  hint={`${fmtNum(r.diferencia.reduccionEmisionesPct, 1)}% menos`}
                />
                <StatCard
                  label="Fallas evitadas"
                  value={fmtNum(r.reactiva.fallas - r.preventiva.fallas, 0)}
                  hint={`${fmtNum(r.diferencia.reduccionFallasPct, 1)}% menos`}
                />
                <StatCard
                  label="Retorno del programa"
                  value={fmtNum(r.diferencia.roi, 0)}
                  suffix="%"
                  hint="Ahorro / costo preventivo"
                />
              </div>

              <div className="card p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-700">Costo anual por concepto</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={datosGrafica}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="concepto" tickLine={false} axisLine={false} fontSize={11} />
                    <YAxis tickLine={false} axisLine={false} fontSize={11} />
                    <Tooltip formatter={(v) => fmtMoney(v)} />
                    <Legend />
                    <Bar dataKey="Reactiva" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Preventiva" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
        </div>
      </div>

      {r && (
        <div className="card overflow-x-auto p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-700">Comparación detallada</h3>
          <table className="table-base">
            <thead>
              <tr>
                <th>Indicador</th>
                <th>Reactiva (actual)</th>
                <th>Preventiva (simulada)</th>
                <th>Diferencia</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Consumo eléctrico</td>
                <td>{fmtNum(r.reactiva.consumoKwh, 0)} kWh</td>
                <td>{fmtNum(r.preventiva.consumoKwh, 0)} kWh</td>
                <td>{fmtNum(r.diferencia.ahorroEnergeticoKwh, 0)} kWh</td>
              </tr>
              <tr>
                <td>Emisiones de CO₂</td>
                <td>{fmtNum(r.reactiva.emisionesTon, 1)} t</td>
                <td>{fmtNum(r.preventiva.emisionesTon, 1)} t</td>
                <td>{fmtNum(r.diferencia.reduccionEmisionesTon, 1)} t</td>
              </tr>
              <tr>
                <td>Fallas al año</td>
                <td>{fmtNum(r.reactiva.fallas, 0)}</td>
                <td>{fmtNum(r.preventiva.fallas, 0)}</td>
                <td>{fmtNum(r.diferencia.reduccionFallasPct, 1)}%</td>
              </tr>
              <tr>
                <td>Horas de parada</td>
                <td>{fmtNum(r.reactiva.horasParada, 0)} h</td>
                <td>{fmtNum(r.preventiva.horasParada, 0)} h</td>
                <td>{fmtNum(r.diferencia.horasParadaEvitadas, 0)} h</td>
              </tr>
              <tr>
                <td>Costo energético</td>
                <td>{fmtMoney(r.reactiva.costoEnergia)}</td>
                <td>{fmtMoney(r.preventiva.costoEnergia)}</td>
                <td>{fmtMoney(r.reactiva.costoEnergia - r.preventiva.costoEnergia)}</td>
              </tr>
              <tr>
                <td>Costo de fallas</td>
                <td>{fmtMoney(r.reactiva.costoFallas)}</td>
                <td>{fmtMoney(r.preventiva.costoFallas)}</td>
                <td>{fmtMoney(r.reactiva.costoFallas - r.preventiva.costoFallas)}</td>
              </tr>
              <tr>
                <td>Costo del programa preventivo</td>
                <td>{fmtMoney(r.reactiva.costoPreventivo)}</td>
                <td>{fmtMoney(r.preventiva.costoPreventivo)}</td>
                <td>{fmtMoney(r.preventiva.costoPreventivo - r.reactiva.costoPreventivo)}</td>
              </tr>
              <tr>
                <td className="font-semibold text-slate-800">Costo total anual</td>
                <td className="font-semibold">{fmtMoney(r.reactiva.costoTotal)}</td>
                <td className="font-semibold">{fmtMoney(r.preventiva.costoTotal)}</td>
                <td className="font-semibold text-emerald-600">
                  {fmtMoney(r.diferencia.ahorroAnual)}
                </td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 text-xs text-slate-400">
            Supuestos del modelo: parque de {r.supuestos.equipos} equipos, {fmtNum(r.supuestos.horasOperacionAnio, 0)} h
            de operación anual, {fmtNum(r.supuestos.potenciaPromedioKw, 0)} kW promedio y factor de emisión de
            {' '}{r.supuestos.factorCo2} kg CO₂/kWh. Los resultados son estimaciones para comparar escenarios,
            no mediciones de campo.
          </p>
        </div>
      )}
    </div>
  );
}

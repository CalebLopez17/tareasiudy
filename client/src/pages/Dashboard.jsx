import { useQuery } from '@tanstack/react-query';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getKpis } from '../api.js';
import StatCard from '../components/StatCard.jsx';
import { ErrorBox, Loading } from '../components/Feedback.jsx';
import { fmtMoney, fmtNum } from '../lib/format.js';

const PIE_COLORS = ['#10b981', '#f43f5e', '#0ea5e9'];

export default function Dashboard() {
  const { data, isLoading, error } = useQuery({ queryKey: ['kpis'], queryFn: getKpis });

  if (isLoading) return <Loading />;
  if (error) return <ErrorBox error={error} />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Resumen operativo</h2>
        <p className="text-sm text-slate-500">
          Indicadores clave de mantenimiento de WEC WCF · actualizado en tiempo real.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="MTTR" value={fmtNum(data.mttrHoras)} suffix="h" hint="Tiempo medio de reparación" icon="⏱" />
        <StatCard label="MTBF" value={fmtNum(data.mtbfDias)} suffix="días" hint="Tiempo medio entre fallos" icon="📈" />
        <StatCard
          label="Mantenimiento preventivo"
          value={fmtNum(data.porcentajePreventivo)}
          suffix="%"
          hint={`${data.preventivos} de ${data.totalOrdenes} órdenes`}
          icon="🛡"
        />
        <StatCard label="Costo acumulado" value={fmtMoney(data.costoTotal)} hint="Costo total registrado" icon="💰" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Órdenes totales" value={data.totalOrdenes} icon="🗂" />
        <StatCard label="Abiertas" value={data.abiertas} icon="📥" />
        <StatCard label="En progreso" value={data.enProgreso} icon="🔧" />
        <StatCard label="Críticas sin cerrar" value={data.criticasAbiertas} icon="🚨" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-4 lg:col-span-2">
          <h3 className="mb-4 text-sm font-semibold text-slate-700">Órdenes por mes</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.ordenesPorMes}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="nombre" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip cursor={{ fill: '#f1f5f9' }} />
              <Bar dataKey="total" name="Órdenes" fill="#2f5fd8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-4">
          <h3 className="mb-4 text-sm font-semibold text-slate-700">Distribución por tipo</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data.ordenesPorTipo}
                dataKey="total"
                nameKey="tipo"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={2}
              >
                {data.ordenesPorTipo.map((entry, index) => (
                  <Cell key={entry.tipo} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="mb-3 text-sm font-semibold text-slate-700">Órdenes por estado</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {data.ordenesPorEstado.map((item) => (
            <div key={item.estado} className="rounded-lg bg-slate-50 p-3">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                {item.estado.replaceAll('_', ' ')}
              </p>
              <p className="mt-1 text-xl font-bold text-slate-900">{item.total}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

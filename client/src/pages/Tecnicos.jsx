import { useQuery } from '@tanstack/react-query';
import { getTecnicos } from '../api.js';
import { EmptyState, ErrorBox, Loading } from '../components/Feedback.jsx';

const COLOR_ESPECIALIDAD = {
  Electricidad: 'bg-amber-100 text-amber-700',
  Mecánica: 'bg-sky-100 text-sky-700',
  Instrumentación: 'bg-violet-100 text-violet-700',
};

export default function Tecnicos() {
  const { data: tecnicos = [], isLoading, error } = useQuery({
    queryKey: ['tecnicos'],
    queryFn: getTecnicos,
  });

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Técnicos de mantenimiento</h2>
        <p className="text-sm text-slate-500">Personal de TLM WEC WCF y su carga de trabajo.</p>
      </div>

      {isLoading && <Loading />}
      {error && <ErrorBox error={error} />}

      {!isLoading && !error && tecnicos.length === 0 && (
        <div className="card"><EmptyState>No hay técnicos registrados.</EmptyState></div>
      )}

      {!isLoading && !error && tecnicos.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tecnicos.map((t) => (
            <div key={t.id} className="card p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                    {t.nombre
                      .split(' ')
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{t.nombre}</p>
                    <span
                      className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        COLOR_ESPECIALIDAD[t.especialidad] ?? 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {t.especialidad}
                    </span>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    t.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {t.activo ? 'Activo' : 'Inactivo'}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                <span className="text-slate-500">Órdenes asignadas</span>
                <span className="font-semibold text-slate-800">{t._count?.ordenes ?? 0}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

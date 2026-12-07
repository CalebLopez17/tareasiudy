import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { crearEquipo, getEquipos } from '../api.js';
import Badge from '../components/Badge.jsx';
import { EmptyState, ErrorBox, Loading } from '../components/Feedback.jsx';
import { fmtDate } from '../lib/format.js';

const FORM_INICIAL = {
  codigo: '',
  nombre: '',
  linea: '',
  ubicacion: '',
  estado: 'OPERATIVO',
};

export default function Equipos() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(FORM_INICIAL);

  const { data: equipos = [], isLoading, error } = useQuery({
    queryKey: ['equipos'],
    queryFn: getEquipos,
  });

  const crear = useMutation({
    mutationFn: (payload) => crearEquipo(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipos'] });
      setOpen(false);
      setForm(FORM_INICIAL);
    },
  });

  const submit = (e) => {
    e.preventDefault();
    crear.mutate(form);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Equipos</h2>
          <p className="text-sm text-slate-500">Catálogo de activos bajo mantenimiento en WEC WCF.</p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
          + Nuevo equipo
        </button>
      </div>

      {isLoading && <Loading />}
      {error && <ErrorBox error={error} />}

      {!isLoading && !error && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table-base">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Equipo</th>
                  <th>Línea</th>
                  <th>Ubicación</th>
                  <th>Estado</th>
                  <th>Instalación</th>
                  <th>Órdenes</th>
                </tr>
              </thead>
              <tbody>
                {equipos.length === 0 && (
                  <tr>
                    <td colSpan={7}><EmptyState>No hay equipos registrados.</EmptyState></td>
                  </tr>
                )}
                {equipos.map((eq) => (
                  <tr key={eq.id} className="hover:bg-slate-50">
                    <td className="font-mono text-xs text-slate-500">{eq.codigo}</td>
                    <td className="font-medium text-slate-800">{eq.nombre}</td>
                    <td className="text-slate-600">{eq.linea}</td>
                    <td className="text-slate-600">{eq.ubicacion}</td>
                    <td><Badge type="estado" value={eq.estado} /></td>
                    <td className="text-slate-600">{fmtDate(eq.fechaInstalacion)}</td>
                    <td className="text-slate-600">{eq._count?.ordenes ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Nuevo equipo</h3>
              <button type="button" className="text-slate-400 hover:text-slate-600" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>
            <form onSubmit={submit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Código</label>
                  <input
                    required
                    className="input"
                    value={form.codigo}
                    onChange={(e) => setForm({ ...form, codigo: e.target.value })}
                    placeholder="EQ-011"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Estado</label>
                  <select
                    className="input"
                    value={form.estado}
                    onChange={(e) => setForm({ ...form, estado: e.target.value })}
                  >
                    {['OPERATIVO', 'EN_MANTENIMIENTO', 'FUERA_SERVICIO'].map((s) => (
                      <option key={s} value={s}>{s.replaceAll('_', ' ')}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Nombre</label>
                <input
                  required
                  className="input"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  placeholder="Bomba centrífuga"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Línea</label>
                  <input
                    required
                    className="input"
                    value={form.linea}
                    onChange={(e) => setForm({ ...form, linea: e.target.value })}
                    placeholder="Línea 1"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Ubicación</label>
                  <input
                    required
                    className="input"
                    value={form.ubicacion}
                    onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
                    placeholder="Nave A"
                  />
                </div>
              </div>

              {crear.isError && (
                <p className="text-sm text-rose-600">No se pudo crear el equipo (¿código duplicado?).</p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary" disabled={crear.isPending}>
                  {crear.isPending ? 'Guardando…' : 'Crear equipo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

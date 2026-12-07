import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { cambiarEstado, crearOrden, getEquipos, getOrdenes, getTecnicos } from '../api.js';
import Badge from '../components/Badge.jsx';
import { EmptyState, ErrorBox, Loading } from '../components/Feedback.jsx';
import { fmtDate, fmtMoney } from '../lib/format.js';

const ESTADOS = ['ABIERTA', 'EN_PROGRESO', 'EN_ESPERA', 'CERRADA'];
const TIPOS = ['PREVENTIVO', 'CORRECTIVO', 'PREDICTIVO'];

const FORM_INICIAL = {
  equipoId: '',
  tecnicoId: '',
  tipo: 'PREVENTIVO',
  prioridad: 'MEDIA',
  descripcion: '',
};

export default function Ordenes() {
  const queryClient = useQueryClient();
  const [estado, setEstado] = useState('');
  const [tipo, setTipo] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(FORM_INICIAL);

  const params = useMemo(() => {
    const p = {};
    if (estado) p.estado = estado;
    if (tipo) p.tipo = tipo;
    return p;
  }, [estado, tipo]);

  const { data: ordenes = [], isLoading, error } = useQuery({
    queryKey: ['ordenes', estado, tipo],
    queryFn: () => getOrdenes(params),
  });
  const { data: equipos = [] } = useQuery({ queryKey: ['equipos'], queryFn: getEquipos });
  const { data: tecnicos = [] } = useQuery({ queryKey: ['tecnicos'], queryFn: getTecnicos });

  const invalidar = () => {
    queryClient.invalidateQueries({ queryKey: ['ordenes'] });
    queryClient.invalidateQueries({ queryKey: ['kpis'] });
  };

  const crear = useMutation({
    mutationFn: (payload) => crearOrden(payload),
    onSuccess: () => {
      invalidar();
      setOpen(false);
      setForm(FORM_INICIAL);
    },
  });

  const cambiar = useMutation({
    mutationFn: ({ id, nuevoEstado }) => cambiarEstado(id, nuevoEstado),
    onSuccess: invalidar,
  });

  const submit = (e) => {
    e.preventDefault();
    crear.mutate({
      ...form,
      tecnicoId: form.tecnicoId || null,
      fechaSolicitud: new Date().toISOString(),
    });
  };

  const accionSiguiente = (orden) => {
    if (orden.estado === 'ABIERTA') return { label: 'Iniciar', nuevoEstado: 'EN_PROGRESO' };
    if (orden.estado === 'EN_ESPERA') return { label: 'Reanudar', nuevoEstado: 'EN_PROGRESO' };
    if (orden.estado === 'EN_PROGRESO') return { label: 'Cerrar', nuevoEstado: 'CERRADA' };
    return null;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Órdenes de mantenimiento</h2>
          <p className="text-sm text-slate-500">Registro y seguimiento de órdenes de trabajo TLM.</p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
          + Nueva orden
        </button>
      </div>

      <div className="card flex flex-wrap gap-3 p-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Estado</label>
          <select className="input" value={estado} onChange={(e) => setEstado(e.target.value)}>
            <option value="">Todos</option>
            {ESTADOS.map((s) => (
              <option key={s} value={s}>
                {s.replaceAll('_', ' ')}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Tipo</label>
          <select className="input" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="">Todos</option>
            {TIPOS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading && <Loading />}
      {error && <ErrorBox error={error} />}

      {!isLoading && !error && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table-base">
              <thead>
                <tr>
                  <th>Folio</th>
                  <th>Equipo</th>
                  <th>Tipo</th>
                  <th>Prioridad</th>
                  <th>Estado</th>
                  <th>Técnico</th>
                  <th>Solicitada</th>
                  <th>Costo</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {ordenes.length === 0 && (
                  <tr>
                    <td colSpan={9}>
                      <EmptyState>No hay órdenes con los filtros seleccionados.</EmptyState>
                    </td>
                  </tr>
                )}
                {ordenes.map((o) => {
                  const accion = accionSiguiente(o);
                  const pendiente = cambiar.isPending && cambiar.variables?.id === o.id;
                  return (
                    <tr key={o.id} className="hover:bg-slate-50">
                      <td className="font-mono text-xs text-slate-500">{o.folio}</td>
                      <td>
                        <p className="font-medium text-slate-800">{o.equipo?.nombre}</p>
                        <p className="text-xs text-slate-400">{o.equipo?.codigo}</p>
                      </td>
                      <td><Badge type="tipo" value={o.tipo} /></td>
                      <td><Badge type="prioridad" value={o.prioridad} /></td>
                      <td><Badge type="estado" value={o.estado} /></td>
                      <td className="text-slate-600">{o.tecnico?.nombre ?? '—'}</td>
                      <td className="text-slate-600">{fmtDate(o.fechaSolicitud)}</td>
                      <td className="text-slate-600">{fmtMoney(o.costo)}</td>
                      <td>
                        {accion ? (
                          <button
                            type="button"
                            className="btn-ghost !px-3 !py-1 text-xs"
                            disabled={pendiente}
                            onClick={() => cambiar.mutate({ id: o.id, nuevoEstado: accion.nuevoEstado })}
                          >
                            {pendiente ? '…' : accion.label}
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Nueva orden de mantenimiento</h3>
              <button
                type="button"
                className="text-slate-400 hover:text-slate-600"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={submit} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Equipo</label>
                <select
                  required
                  className="input"
                  value={form.equipoId}
                  onChange={(e) => setForm({ ...form, equipoId: e.target.value })}
                >
                  <option value="">Seleccione un equipo</option>
                  {equipos.map((eq) => (
                    <option key={eq.id} value={eq.id}>
                      {eq.codigo} · {eq.nombre}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Técnico (opcional)</label>
                <select
                  className="input"
                  value={form.tecnicoId}
                  onChange={(e) => setForm({ ...form, tecnicoId: e.target.value })}
                >
                  <option value="">Sin asignar</option>
                  {tecnicos.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nombre} · {t.especialidad}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Tipo</label>
                  <select
                    className="input"
                    value={form.tipo}
                    onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                  >
                    {TIPOS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Prioridad</label>
                  <select
                    className="input"
                    value={form.prioridad}
                    onChange={(e) => setForm({ ...form, prioridad: e.target.value })}
                  >
                    {['BAJA', 'MEDIA', 'ALTA', 'CRITICA'].map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Descripción</label>
                <textarea
                  required
                  rows={3}
                  className="input"
                  value={form.descripcion}
                  onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                  placeholder="Describa el trabajo a realizar o la falla detectada"
                />
              </div>

              {crear.isError && (
                <p className="text-sm text-rose-600">No se pudo crear la orden. Revisa los datos.</p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary" disabled={crear.isPending}>
                  {crear.isPending ? 'Guardando…' : 'Crear orden'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

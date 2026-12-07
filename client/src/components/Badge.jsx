const MAPS = {
  tipo: {
    PREVENTIVO: 'bg-emerald-100 text-emerald-700',
    CORRECTIVO: 'bg-rose-100 text-rose-700',
    PREDICTIVO: 'bg-sky-100 text-sky-700',
  },
  prioridad: {
    BAJA: 'bg-slate-100 text-slate-600',
    MEDIA: 'bg-amber-100 text-amber-700',
    ALTA: 'bg-orange-100 text-orange-700',
    CRITICA: 'bg-red-100 text-red-700',
  },
  estado: {
    ABIERTA: 'bg-slate-100 text-slate-600',
    EN_PROGRESO: 'bg-blue-100 text-blue-700',
    EN_ESPERA: 'bg-amber-100 text-amber-700',
    CERRADA: 'bg-emerald-100 text-emerald-700',
    OPERATIVO: 'bg-emerald-100 text-emerald-700',
    EN_MANTENIMIENTO: 'bg-amber-100 text-amber-700',
    FUERA_SERVICIO: 'bg-rose-100 text-rose-700',
  },
};

export default function Badge({ type, value }) {
  const cls = MAPS[type]?.[value] ?? 'bg-slate-100 text-slate-600';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {value?.replaceAll('_', ' ')}
    </span>
  );
}

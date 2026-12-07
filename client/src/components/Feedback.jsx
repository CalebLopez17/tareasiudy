export function Loading({ label = 'Cargando información…' }) {
  return (
    <div className="flex items-center justify-center py-16 text-sm text-slate-400">
      <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-brand-600" />
      {label}
    </div>
  );
}

export function ErrorBox({ error }) {
  return (
    <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
      No se pudo cargar la información. Verifica que la API esté en ejecución.
      {error?.message && <p className="mt-1 text-xs text-rose-500">{error.message}</p>}
    </div>
  );
}

export function EmptyState({ children }) {
  return (
    <div className="py-12 text-center text-sm text-slate-400">{children}</div>
  );
}

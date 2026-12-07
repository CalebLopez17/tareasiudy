import { NavLink, useLocation } from 'react-router-dom';

const NAV = [
  { to: '/', label: 'Panel', icon: '▦' },
  { to: '/ordenes', label: 'Órdenes', icon: '🛠' },
  { to: '/equipos', label: 'Equipos', icon: '⚙' },
  { to: '/tecnicos', label: 'Técnicos', icon: '👷' },
];

function NavItems({ onNavigate }) {
  return NAV.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
          isActive ? 'bg-brand-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }`
      }
    >
      <span aria-hidden>{item.icon}</span>
      {item.label}
    </NavLink>
  ));
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const current = NAV.find((n) => n.to === pathname);

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 flex-col bg-slate-900 p-4 md:flex">
        <div className="mb-8 px-2">
          <p className="text-lg font-bold text-white">WEC WCF</p>
          <p className="text-xs text-slate-400">Sistema de Mantenimiento</p>
        </div>
        <nav className="flex flex-col gap-1">
          <NavItems />
        </nav>
        <div className="mt-auto px-2 pt-6 text-xs text-slate-500">
          <p>Mantenimiento (TLM)</p>
          <p>v1.0 · {new Date().getFullYear()}</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-900 md:hidden">WEC WCF</span>
            <h1 className="text-lg font-semibold text-slate-900">{current?.label ?? 'Panel'}</h1>
          </div>
          <div className="text-right text-xs text-slate-500">
            <p className="font-medium text-slate-600">Área de Mantenimiento</p>
            <p>WEC WCF · TLM</p>
          </div>
        </header>

        <nav className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 md:hidden">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium ${
                  isActive ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

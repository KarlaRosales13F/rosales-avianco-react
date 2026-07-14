import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface NavItem {
  to: string;
  label: string;
  soloStaff?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/vuelos', label: 'Vuelos' },
  { to: '/reservas', label: 'Reservas' },
  { to: '/pasajeros', label: 'Pasajeros' },
  { to: '/aeropuertos', label: 'Aeropuertos' },
  { to: '/aeronaves', label: 'Aeronaves' },
  { to: '/tripulacion', label: 'Tripulación', soloStaff: true },
  { to: '/facturas', label: 'Facturas' },
  { to: '/pagos', label: 'Pagos' },
];

function claseNavLink({ isActive }: { isActive: boolean }): string {
  return `rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
    isActive ? 'bg-primary text-white' : 'text-gray-300 hover:bg-dark hover:text-white'
  }`;
}

export function PrivateLayout() {
  const navigate = useNavigate();
  const { user, isStaff, logout } = useAuthStore();

  const items = NAV_ITEMS.filter((item) => !item.soloStaff || isStaff);

  async function handleLogout() {
    await logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="flex min-h-screen bg-dark text-white">
      {/* Sidebar escritorio */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col border-r border-dark-border bg-dark-surface md:flex">
        <Link to="/" className="border-b border-dark-border px-6 py-5 text-2xl font-black">
          <span className="text-primary">AVIAN</span>CO
        </Link>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} className={claseNavLink}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-dark-border p-4">
          <p className="truncate text-sm font-semibold">{user?.username}</p>
          <p className="text-xs text-gray-400">{isStaff ? 'Staff / Administrador' : 'Cliente'}</p>
          <button
            onClick={handleLogout}
            className="mt-3 w-full rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary-light transition-colors hover:bg-primary hover:text-white"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Contenido */}
      <div className="min-w-0 flex-1 md:ml-60">
        {/* Barra superior móvil */}
        <header className="sticky top-0 z-10 border-b border-dark-border bg-dark-surface md:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <Link to="/" className="text-xl font-black">
              <span className="text-primary">AVIAN</span>CO
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-primary px-3 py-1.5 text-xs font-semibold text-primary-light"
            >
              Salir
            </button>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-4 pb-3">
            {items.map((item) => (
              <NavLink key={item.to} to={item.to} className={claseNavLink}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

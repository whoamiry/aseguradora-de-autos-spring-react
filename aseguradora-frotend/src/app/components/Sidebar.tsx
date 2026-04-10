import { NavLink } from 'react-router';
import { LayoutDashboard, Users, Car, FileText, LogOut, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Sidebar() {
  const { logout } = useApp();

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/clientes', icon: Users, label: 'Clientes' },
    { to: '/vehiculos', icon: Car, label: 'Vehículos' },
    { to: '/polizas', icon: FileText, label: 'Pólizas' },
  ];

  return (
    <aside className="print:hidden w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#1c42e8' }}>
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-sidebar-foreground">Auto Seguro</h1>
            <p className="text-xs text-muted-foreground">Aseguradora de Autos</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  }`
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? '#1c42e8' : undefined
                })}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}

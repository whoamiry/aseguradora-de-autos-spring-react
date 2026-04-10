import { Bell, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Header() {
  const { user } = useApp();

  return (
    <header className="print:hidden h-16 bg-card border-b border-border flex items-center justify-between px-6">
      <div>
        <h2 className="text-foreground">Sistema de Gestión de Pólizas</h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-foreground" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: '#1c42e8' }}>
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-foreground">{user?.name}</p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

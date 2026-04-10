import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function CoberturasList() {
  const { coberturas, deleteCobertura } = useApp();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = coberturas.filter((c) =>
    c.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string, nombre: string) => {
    if (window.confirm(`¿Estás seguro de eliminar la cobertura "${nombre}"?`)) {
      await deleteCobertura(id);
      toast.success('Cobertura eliminada');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Coberturas</h1>
          <p className="text-muted-foreground">Administra las coberturas disponibles para pólizas</p>
        </div>
        <button
          onClick={() => navigate('/coberturas/nueva')}
          className="flex items-center gap-2 px-4 py-3 rounded-lg text-white transition-all hover:opacity-90"
          style={{ backgroundColor: '#1c42e8' }}
        >
          <Plus className="w-5 h-5" />
          Nueva Cobertura
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre..."
              className="w-full pl-10 pr-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground">Nombre</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Precio base</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Activa</th>
                <th className="text-right py-3 px-4 text-muted-foreground">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-border hover:bg-sidebar-accent">
                  <td className="py-3 px-4 text-foreground">{c.nombre}</td>
                  <td className="py-3 px-4 text-foreground">
                    ${Number(c.precioBase || 0).toLocaleString('es-MX')}
                  </td>
                  <td className="py-3 px-4 text-foreground">{c.activa ? 'Sí' : 'No'}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigate(`/coberturas/${c.id}/editar`)}
                        className="p-2 hover:bg-background rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Pencil className="w-4 h-4 text-foreground" />
                      </button>
                      <button
                        onClick={() => handleDelete(c.id, c.nombre)}
                        className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No se encontraron coberturas</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


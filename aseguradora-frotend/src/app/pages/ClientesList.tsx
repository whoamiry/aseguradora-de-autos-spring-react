import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Plus, Search, Eye, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function ClientesList() {
  const { clientes, deleteCliente } = useApp();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClientes = clientes.filter(cliente =>
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.telefono.includes(searchTerm)
  );

  const handleDelete = async (id: string, nombre: string) => {
    if (window.confirm(`¿Estás seguro de eliminar a ${nombre}?`)) {
      await deleteCliente(id);
      toast.success('Cliente eliminado');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Clientes</h1>
          <p className="text-muted-foreground">Gestiona la base de datos de clientes</p>
        </div>
        <button
          onClick={() => navigate('/clientes/nuevo')}
          className="flex items-center gap-2 px-4 py-3 rounded-lg text-white transition-all hover:opacity-90"
          style={{ backgroundColor: '#1c42e8' }}
        >
          <Plus className="w-5 h-5" />
          Nuevo Cliente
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
              placeholder="Buscar por nombre, email o teléfono..."
              className="w-full pl-10 pr-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground">Nombre</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Email</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Teléfono</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Dirección</th>
                <th className="text-right py-3 px-4 text-muted-foreground">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredClientes.map((cliente) => (
                <tr key={cliente.id} className="border-b border-border hover:bg-sidebar-accent">
                  <td className="py-3 px-4 text-foreground">{cliente.nombre}</td>
                  <td className="py-3 px-4 text-foreground">{cliente.email}</td>
                  <td className="py-3 px-4 text-foreground">{cliente.telefono}</td>
                  <td className="py-3 px-4 text-foreground">{cliente.direccion}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigate(`/clientes/${cliente.id}`)}
                        className="p-2 hover:bg-background rounded-lg transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                      <button
                        onClick={() => navigate(`/clientes/${cliente.id}/editar`)}
                        className="p-2 hover:bg-background rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Pencil className="w-4 h-4 text-foreground" />
                      </button>
                      <button
                        onClick={() => handleDelete(cliente.id, cliente.nombre)}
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

          {filteredClientes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No se encontraron clientes</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

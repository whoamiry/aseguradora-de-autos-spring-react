import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function VehiculosList() {
  const { vehiculos, clientes, deleteVehiculo } = useApp();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const getClienteNombre = (clienteId: string) => {
    const cliente = clientes.find(c => c.id === clienteId);
    return cliente?.nombre || 'N/A';
  };

  const filteredVehiculos = vehiculos.filter(vehiculo =>
    vehiculo.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehiculo.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehiculo.placas.toLowerCase().includes(searchTerm.toLowerCase()) ||
    getClienteNombre(vehiculo.clienteId).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string, descripcion: string) => {
    if (window.confirm(`¿Estás seguro de eliminar ${descripcion}?`)) {
      await deleteVehiculo(id);
      toast.success('Vehículo eliminado');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Vehículos</h1>
          <p className="text-muted-foreground">Gestiona el registro de vehículos</p>
        </div>
        <button
          onClick={() => navigate('/vehiculos/nuevo')}
          className="flex items-center gap-2 px-4 py-3 rounded-lg text-white transition-all hover:opacity-90"
          style={{ backgroundColor: '#1c42e8' }}
        >
          <Plus className="w-5 h-5" />
          Nuevo Vehículo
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
              placeholder="Buscar por marca, modelo, placas o cliente..."
              className="w-full pl-10 pr-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground">Marca</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Modelo</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Año</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Placas</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Cliente</th>
                <th className="text-right py-3 px-4 text-muted-foreground">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredVehiculos.map((vehiculo) => (
                <tr key={vehiculo.id} className="border-b border-border hover:bg-sidebar-accent">
                  <td className="py-3 px-4 text-foreground">{vehiculo.marca}</td>
                  <td className="py-3 px-4 text-foreground">{vehiculo.modelo}</td>
                  <td className="py-3 px-4 text-foreground">{vehiculo.año}</td>
                  <td className="py-3 px-4 text-foreground">{vehiculo.placas}</td>
                  <td className="py-3 px-4 text-foreground">{getClienteNombre(vehiculo.clienteId)}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigate(`/vehiculos/${vehiculo.id}/editar`)}
                        className="p-2 hover:bg-background rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Pencil className="w-4 h-4 text-foreground" />
                      </button>
                      <button
                        onClick={() => handleDelete(vehiculo.id, `${vehiculo.marca} ${vehiculo.modelo}`)}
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

          {filteredVehiculos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No se encontraron vehículos</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

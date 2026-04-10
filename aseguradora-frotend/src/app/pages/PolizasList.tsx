import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Plus, Search, Eye } from 'lucide-react';

export function PolizasList() {
  const { polizas, clientes, vehiculos } = useApp();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState<'TODOS' | 'ACTIVA' | 'CANCELADA'>('TODOS');

  const getClienteNombre = (clienteId: string) => {
    const cliente = clientes.find(c => c.id === clienteId);
    return cliente?.nombre || 'N/A';
  };

  const getVehiculoDescripcion = (vehiculoId: string) => {
    const vehiculo = vehiculos.find(v => v.id === vehiculoId);
    return vehiculo ? `${vehiculo.marca} ${vehiculo.modelo}` : 'N/A';
  };

  const filteredPolizas = polizas.filter(poliza => {
    const term = searchTerm.toLowerCase();
    const numero = poliza.numero || '';
    const clienteNombre = getClienteNombre(poliza.clienteId) || '';
    const vehiculoDesc = getVehiculoDescripcion(poliza.vehiculoId) || '';

    const matchesSearch =
      numero.toLowerCase().includes(term) ||
      clienteNombre.toLowerCase().includes(term) ||
      vehiculoDesc.toLowerCase().includes(term);

    const matchesEstado = filterEstado === 'TODOS' || poliza.estado === filterEstado;

    return matchesSearch && matchesEstado;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Pólizas</h1>
          <p className="text-muted-foreground">Gestiona el registro de pólizas de seguros</p>
        </div>
        <button
          onClick={() => navigate('/polizas/nueva')}
          className="flex items-center gap-2 px-4 py-3 rounded-lg text-white transition-all hover:opacity-90"
          style={{ backgroundColor: '#1c42e8' }}
        >
          <Plus className="w-5 h-5" />
          Nueva Póliza
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por número, cliente o vehículo..."
              className="w-full pl-10 pr-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>
          <select
            value={filterEstado}
            onChange={(e) =>
              setFilterEstado(e.target.value as 'TODOS' | 'ACTIVA' | 'CANCELADA')
            }
            className="px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
          >
            <option value="TODOS">Todos los estados</option>
            <option value="ACTIVA">Activas</option>
            <option value="CANCELADA">Canceladas</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground">Número</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Cliente</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Vehículo</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Vigencia</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Prima</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Estado</th>
                <th className="text-right py-3 px-4 text-muted-foreground">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredPolizas.map((poliza) => (
                <tr key={poliza.id} className="border-b border-border hover:bg-sidebar-accent">
                  <td className="py-3 px-4 text-foreground">{poliza.numero}</td>
                  <td className="py-3 px-4 text-foreground">{getClienteNombre(poliza.clienteId)}</td>
                  <td className="py-3 px-4 text-foreground">{getVehiculoDescripcion(poliza.vehiculoId)}</td>
                  <td className="py-3 px-4 text-foreground">
                    {new Date(poliza.fechaInicio).toLocaleDateString('es-MX')} - {new Date(poliza.fechaFin).toLocaleDateString('es-MX')}
                  </td>
                  <td className="py-3 px-4 text-foreground">
                    ${poliza.prima.toLocaleString('es-MX')}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs"
                      style={{
                        backgroundColor: poliza.estado === 'ACTIVA' ? '#d1fae5' : '#fee2e2',
                        color: poliza.estado === 'ACTIVA' ? '#10b981' : '#dc2626'
                      }}
                    >
                      {poliza.estado}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigate(`/polizas/${poliza.id}`)}
                        className="p-2 hover:bg-background rounded-lg transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPolizas.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No se encontraron pólizas</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

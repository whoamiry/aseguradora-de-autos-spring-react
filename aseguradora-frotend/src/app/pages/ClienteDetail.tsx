import { useNavigate, useParams } from 'react-router';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Mail, Phone, MapPin, Car, Pencil } from 'lucide-react';

export function ClienteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getCliente, getVehiculosByCliente } = useApp();

  const cliente = id ? getCliente(id) : undefined;
  const vehiculos = id ? getVehiculosByCliente(id) : [];

  if (!cliente) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Cliente no encontrado</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/clientes')}
            className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-foreground mb-2">Detalle del Cliente</h1>
            <p className="text-muted-foreground">Información completa del cliente</p>
          </div>
        </div>
        <button
          onClick={() => navigate(`/clientes/${id}/editar`)}
          className="flex items-center gap-2 px-4 py-3 rounded-lg text-white transition-all hover:opacity-90"
          style={{ backgroundColor: '#1c42e8' }}
        >
          <Pencil className="w-5 h-5" />
          Editar
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-foreground mb-6">Información General</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-muted-foreground mb-2">Nombre</p>
            <p className="text-foreground">{cliente.nombre}</p>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground text-sm">Email</p>
              <p className="text-foreground">{cliente.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground text-sm">Teléfono</p>
              <p className="text-foreground">{cliente.telefono}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground text-sm">Dirección</p>
              <p className="text-foreground">{cliente.direccion}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-foreground">Vehículos Asociados</h2>
          <button
            onClick={() => navigate('/vehiculos/nuevo', { state: { clienteId: id } })}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-all hover:opacity-90"
            style={{ backgroundColor: '#1c42e8' }}
          >
            <Car className="w-5 h-5" />
            Agregar Vehículo
          </button>
        </div>

        {vehiculos.length === 0 ? (
          <div className="text-center py-8">
            <Car className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Este cliente no tiene vehículos registrados</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vehiculos.map((vehiculo) => (
              <div
                key={vehiculo.id}
                className="border border-border rounded-lg p-4 hover:bg-sidebar-accent transition-colors cursor-pointer"
                onClick={() => navigate(`/vehiculos/${vehiculo.id}`)}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#e8eeff' }}>
                    <Car className="w-5 h-5" style={{ color: '#1c42e8' }} />
                  </div>
                  <div>
                    <p className="text-foreground">{vehiculo.marca} {vehiculo.modelo}</p>
                    <p className="text-muted-foreground text-sm">{vehiculo.año}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">Placas: {vehiculo.placas}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

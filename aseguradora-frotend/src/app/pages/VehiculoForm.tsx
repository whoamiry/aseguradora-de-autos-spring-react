import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router';
import { useApp } from '../context/AppContext';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function VehiculoForm() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addVehiculo, updateVehiculo, getVehiculo, clientes } = useApp();
  const isEdit = !!id;

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [año, setAño] = useState('');
  const [placas, setPlacas] = useState('');
  const [vin, setVin] = useState('');
  const [clienteId, setClienteId] = useState(location.state?.clienteId || '');

  useEffect(() => {
    if (isEdit && id) {
      const vehiculo = getVehiculo(id);
      if (vehiculo) {
        setMarca(vehiculo.marca);
        setModelo(vehiculo.modelo);
        setAño(String(vehiculo.año));
        setPlacas(vehiculo.placas);
        setVin(vehiculo.vin);
        setClienteId(vehiculo.clienteId);
      }
    }
  }, [id, isEdit, getVehiculo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!clienteId) {
      toast.error('Debes seleccionar un cliente');
      return;
    }

    if (isEdit && id) {
      await updateVehiculo(id, { marca, modelo, año: parseInt(año), placas, vin, clienteId });
      toast.success('Vehículo actualizado');
    } else {
      await addVehiculo({ marca, modelo, año: parseInt(año), placas, vin, clienteId });
      toast.success('Vehículo creado');
    }

    if (location.state?.clienteId) {
      navigate(`/clientes/${location.state.clienteId}`);
    } else {
      navigate('/vehiculos');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/vehiculos')}
          className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-foreground mb-2">{isEdit ? 'Editar Vehículo' : 'Nuevo Vehículo'}</h1>
          <p className="text-muted-foreground">
            {isEdit ? 'Actualiza la información del vehículo' : 'Registra un nuevo vehículo'}
          </p>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
          <div>
            <label className="block text-foreground mb-2">
              Cliente
            </label>
            <select
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              required
            >
              <option value="">Seleccionar cliente</option>
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-foreground mb-2">
                Marca
              </label>
              <input
                type="text"
                value={marca}
                onChange={(e) => setMarca(e.target.value)}
                placeholder="Toyota"
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                required
              />
            </div>

            <div>
              <label className="block text-foreground mb-2">
                Modelo
              </label>
              <input
                type="text"
                value={modelo}
                onChange={(e) => setModelo(e.target.value)}
                placeholder="Corolla"
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-foreground mb-2">
                Año
              </label>
              <input
                type="number"
                value={año}
                onChange={(e) => setAño(e.target.value)}
                placeholder="2023"
                min="1900"
                max="2100"
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                required
              />
            </div>

            <div>
              <label className="block text-foreground mb-2">
                Placas
              </label>
              <input
                type="text"
                value={placas}
                onChange={(e) => setPlacas(e.target.value.toUpperCase())}
                placeholder="ABC-123-XY"
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-foreground mb-2">
              VIN (Número de Identificación Vehicular)
            </label>
            <input
              type="text"
              value={vin}
              onChange={(e) => setVin(e.target.value.toUpperCase())}
              placeholder="1HGBH41JXMN109186"
              maxLength={17}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-6 py-3 rounded-lg text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#1c42e8' }}
            >
              {isEdit ? 'Actualizar Vehículo' : 'Crear Vehículo'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/vehiculos')}
              className="px-6 py-3 rounded-lg border border-border text-foreground hover:bg-sidebar-accent transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

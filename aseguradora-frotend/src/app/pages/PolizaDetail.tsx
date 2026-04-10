import { useNavigate, useParams } from 'react-router';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Pencil, XCircle, Trash2, Printer } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export function PolizaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPoliza, getCliente, getVehiculo, cancelPoliza, deletePoliza } = useApp();
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const poliza = id ? getPoliza(id) : undefined;
  const cliente = poliza ? getCliente(poliza.clienteId) : undefined;
  const vehiculo = poliza ? getVehiculo(poliza.vehiculoId) : undefined;

  if (!poliza || !cliente || !vehiculo) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Póliza no encontrada</p>
      </div>
    );
  }

  const handleCancel = async () => {
    if (id) {
      await cancelPoliza(id);
      toast.success('Póliza cancelada');
      setShowCancelModal(false);
    }
  };

  const handleDelete = async () => {
    if (id) {
      await deletePoliza(id);
      toast.success('Póliza eliminada');
      navigate('/polizas');
    }
  };

  const primaNum = Number(poliza.prima) || 0;
  const primaMensual = poliza.paymentFrequency === 'ANNUAL' ? primaNum / 12 : primaNum;
  const plazosLabel: Record<number, string> = { 1: '1 mes', 3: '3 meses', 6: '6 meses', 12: '1 año', 24: '2 años', 36: '3 años' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/polizas')} className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-foreground mb-2">Detalle de Póliza</h1>
            <p className="text-muted-foreground">Información completa de la póliza</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate(`/polizas/${id}/imprimir`)} className="flex items-center gap-2 px-4 py-3 rounded-lg border border-border text-foreground hover:bg-sidebar-accent transition-colors">
            <Printer className="w-5 h-5" />
            Imprimir
          </button>
          {poliza.estado === 'ACTIVA' && (
            <button onClick={() => navigate(`/polizas/${id}/editar`)} className="flex items-center gap-2 px-4 py-3 rounded-lg text-white transition-all hover:opacity-90" style={{ backgroundColor: '#1c42e8' }}>
              <Pencil className="w-5 h-5" />
              Editar
            </button>
          )}
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-foreground mb-1">{poliza.numero}</h2>
            <span
              className="inline-flex items-center px-3 py-1 rounded-full text-sm"
              style={{
                backgroundColor: poliza.estado === 'ACTIVA' ? '#d1fae5' : '#fee2e2',
                color: poliza.estado === 'ACTIVA' ? '#10b981' : '#dc2626'
              }}
            >
              {poliza.estado}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-background rounded-lg">
            <h3 className="text-muted-foreground mb-3">Información del Cliente</h3>
            <div className="space-y-2">
              <div><p className="text-sm text-muted-foreground">Nombre</p><p className="text-foreground">{cliente.nombre}</p></div>
              <div><p className="text-sm text-muted-foreground">Email</p><p className="text-foreground">{cliente.email}</p></div>
              <div><p className="text-sm text-muted-foreground">Teléfono</p><p className="text-foreground">{cliente.telefono}</p></div>
              <div><p className="text-sm text-muted-foreground">Dirección</p><p className="text-foreground">{cliente.direccion}</p></div>
            </div>
          </div>

          <div className="p-4 bg-background rounded-lg">
            <h3 className="text-muted-foreground mb-3">Información del Vehículo</h3>
            <div className="space-y-2">
              <div><p className="text-sm text-muted-foreground">Vehículo</p><p className="text-foreground">{vehiculo.marca} {vehiculo.modelo}</p></div>
              <div><p className="text-sm text-muted-foreground">Año</p><p className="text-foreground">{vehiculo.año}</p></div>
              <div><p className="text-sm text-muted-foreground">Placas</p><p className="text-foreground">{vehiculo.placas}</p></div>
              <div><p className="text-sm text-muted-foreground">VIN</p><p className="text-foreground">{vehiculo.vin}</p></div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-background rounded-lg">
          <h3 className="text-muted-foreground mb-3">Cobertura</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Tipo</p>
              <p className="text-foreground font-medium">{poliza.coverageName}</p>
              {poliza.coverageDescription && <p className="text-sm text-muted-foreground mt-1">{poliza.coverageDescription}</p>}
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Plazo / Frecuencia</p>
              <p className="text-foreground">{plazosLabel[poliza.termMonths] || `${poliza.termMonths} meses`}</p>
              <p className="text-muted-foreground text-sm">{poliza.paymentFrequency === 'MONTHLY' ? 'Pago Mensual' : 'Pago Anual'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Vigencia</p>
              <p className="text-foreground">{new Date(poliza.fechaInicio).toLocaleDateString('es-MX')}</p>
              <p className="text-foreground">al {new Date(poliza.fechaFin).toLocaleDateString('es-MX')}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-background rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Prima {poliza.paymentFrequency === 'MONTHLY' ? 'mensual' : 'anual'}</p>
            <p className="text-foreground" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              ${primaNum.toLocaleString('es-MX')}
            </p>
            {poliza.paymentFrequency === 'ANNUAL' && (
              <p className="text-sm text-muted-foreground mt-1">≈ ${primaMensual.toLocaleString('es-MX', { maximumFractionDigits: 2 })}/mes</p>
            )}
          </div>
          <div className="p-4 bg-background rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Total del plazo</p>
            <p className="text-foreground" style={{ fontSize: '1.5rem', fontWeight: 600, color: '#1c42e8' }}>
              ${(poliza.paymentFrequency === 'MONTHLY' ? primaNum * poliza.termMonths : primaNum * (poliza.termMonths / 12)).toLocaleString('es-MX', { maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        {poliza.estado === 'ACTIVA' && (
          <button onClick={() => setShowCancelModal(true)} className="flex items-center gap-2 px-4 py-3 rounded-lg text-white transition-all hover:opacity-90" style={{ backgroundColor: '#f59e0b' }}>
            <XCircle className="w-5 h-5" />
            Cancelar Póliza
          </button>
        )}
        <button onClick={() => setShowDeleteModal(true)} className="flex items-center gap-2 px-4 py-3 rounded-lg bg-destructive text-destructive-foreground hover:opacity-90 transition-all">
          <Trash2 className="w-5 h-5" />
          Eliminar Póliza
        </button>
      </div>

      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl p-6 max-w-md w-full mx-4">
            <h2 className="text-foreground mb-4">Cancelar Póliza</h2>
            <p className="text-muted-foreground mb-6">¿Estás seguro de que deseas cancelar esta póliza? Esta acción cambiará el estado de la póliza a CANCELADA.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowCancelModal(false)} className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-sidebar-accent transition-colors">Cancelar</button>
              <button onClick={handleCancel} className="px-4 py-2 rounded-lg text-white transition-all hover:opacity-90" style={{ backgroundColor: '#f59e0b' }}>Confirmar Cancelación</button>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl p-6 max-w-md w-full mx-4 border-2 border-destructive">
            <h2 className="text-destructive mb-4">⚠️ Eliminar Póliza</h2>
            <p className="text-muted-foreground mb-6">¿Estás seguro de que deseas eliminar permanentemente esta póliza? Esta acción NO se puede deshacer.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowDeleteModal(false)} className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-sidebar-accent transition-colors">Cancelar</button>
              <button onClick={handleDelete} className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground hover:opacity-90 transition-all">Eliminar Permanentemente</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

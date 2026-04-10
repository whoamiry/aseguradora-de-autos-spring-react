import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Shield, X } from 'lucide-react';

export function PolizaPrint() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPoliza, getCliente, getVehiculo } = useApp();

  const poliza = id ? getPoliza(id) : undefined;
  const cliente = poliza ? getCliente(poliza.clienteId) : undefined;
  const vehiculo = poliza ? getVehiculo(poliza.vehiculoId) : undefined;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') navigate(`/polizas/${id}`);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [id, navigate]);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'poliza';
    return () => { document.title = originalTitle; };
  }, []);

  if (!poliza || !cliente || !vehiculo) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Póliza no encontrada</p>
      </div>
    );
  }

  const primaNum = Number(poliza.prima) || 0;
  const primaMensual = poliza.paymentFrequency === 'ANNUAL' ? primaNum / 12 : primaNum;
  const primaTotal = poliza.paymentFrequency === 'MONTHLY'
    ? primaNum * poliza.termMonths
    : primaNum * (poliza.termMonths / 12);
  const plazosLabel: Record<number, string> = { 1: '1 mes', 3: '3 meses', 6: '6 meses', 12: '1 año', 24: '2 años', 36: '3 años' };

  return (
    <div className="min-h-screen bg-background">
      {/* Toolbar (oculto al imprimir) */}
      <div className="print:hidden fixed top-0 left-0 right-0 bg-card border-b border-border p-4 flex items-center justify-between z-10">
        <h2 className="text-foreground">Vista de Impresión</h2>
        <div className="flex gap-3">
          <button onClick={() => window.print()} className="px-4 py-2 rounded-lg text-white transition-all hover:opacity-90" style={{ backgroundColor: '#1c42e8' }}>
            Imprimir
          </button>
          <button onClick={() => navigate(`/polizas/${id}`)} className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors">
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      <style>
        {`
          @media print {
            @page {
              padding: 5mm;
              margin: 5mm;
              size: auto;
            }
            body {
              background: white !important;
            }
            .printable-area {
              zoom: 0.85; /* Escala todo el diseño sin cambiar las clases CSS */
              width: 100% !important;
              margin: 0 !important;
              padding: 0 !important;
            }
          }
        `}
      </style>

      <div className="max-w-4xl mx-auto p-8 pt-24 print:p-0 print:pt-4 printable-area">
        <div className="bg-white rounded-xl border-2 border-gray-300 p-12 print:border-0 print:shadow-none">

          {/* Header */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#1c42e8' }}>
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-gray-900" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Auto Seguro</h1>
                <p className="text-gray-600">Aseguradora de Autos</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-900" style={{ fontSize: '1.25rem', fontWeight: 600 }}>{poliza.numero}</p>
              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-sm mt-2"
                style={{
                  backgroundColor: poliza.estado === 'ACTIVA' ? '#d1fae5' : '#fee2e2',
                  color: poliza.estado === 'ACTIVA' ? '#10b981' : '#dc2626'
                }}
              >
                {poliza.estado}
              </span>
            </div>
          </div>

          {/* Asegurado */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: '1.1rem', fontWeight: 600 }}>Información del Asegurado</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-gray-500 text-sm mb-1">Nombre</p><p className="text-gray-900" style={{ fontWeight: 500 }}>{cliente.nombre}</p></div>
              <div><p className="text-gray-500 text-sm mb-1">Email</p><p className="text-gray-900" style={{ fontWeight: 500 }}>{cliente.email}</p></div>
              <div><p className="text-gray-500 text-sm mb-1">Teléfono</p><p className="text-gray-900" style={{ fontWeight: 500 }}>{cliente.telefono}</p></div>
              <div><p className="text-gray-500 text-sm mb-1">Dirección</p><p className="text-gray-900" style={{ fontWeight: 500 }}>{cliente.direccion}</p></div>
            </div>
          </div>

          {/* Vehículo */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: '1.1rem', fontWeight: 600 }}>Información del Vehículo</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-gray-500 text-sm mb-1">Marca y Modelo</p><p className="text-gray-900" style={{ fontWeight: 500 }}>{vehiculo.marca} {vehiculo.modelo}</p></div>
              <div><p className="text-gray-500 text-sm mb-1">Año</p><p className="text-gray-900" style={{ fontWeight: 500 }}>{vehiculo.año}</p></div>
              <div><p className="text-gray-500 text-sm mb-1">Placas</p><p className="text-gray-900" style={{ fontWeight: 500 }}>{vehiculo.placas}</p></div>
              <div><p className="text-gray-500 text-sm mb-1">VIN</p><p className="text-gray-900" style={{ fontWeight: 500 }}>{vehiculo.vin}</p></div>
            </div>
          </div>

          {/* Cobertura */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: '1.1rem', fontWeight: 600 }}>Cobertura y Vigencia</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 text-sm mb-1">Tipo de Cobertura</p>
                <p className="text-gray-900" style={{ fontWeight: 500 }}>{poliza.coverageName}</p>
                {poliza.coverageDescription && <p className="text-gray-500 text-sm mt-1">{poliza.coverageDescription}</p>}
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Plazo / Frecuencia</p>
                <p className="text-gray-900" style={{ fontWeight: 500 }}>
                  {plazosLabel[poliza.termMonths] || `${poliza.termMonths} meses`} · {poliza.paymentFrequency === 'MONTHLY' ? 'Pago Mensual' : 'Pago Anual'}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Fecha de Inicio</p>
                <p className="text-gray-900" style={{ fontWeight: 500 }}>
                  {new Date(poliza.fechaInicio).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Fecha de Vencimiento</p>
                <p className="text-gray-900" style={{ fontWeight: 500 }}>
                  {new Date(poliza.fechaFin).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          </div>

          {/* Resumen financiero */}
          <div className="mb-1 bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: '1.1rem', fontWeight: 600 }}>Resumen Financiero</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-gray-500 text-sm mb-1">Prima {poliza.paymentFrequency === 'MONTHLY' ? 'mensual' : 'anual'}</p>
                <p className="text-gray-900" style={{ fontSize: '1.2rem', fontWeight: 700 }}>${primaNum.toLocaleString('es-MX')} MXN</p>
              </div>
              {poliza.paymentFrequency === 'ANNUAL' && (
                <div>
                  <p className="text-gray-500 text-sm mb-1">Equivalente mensual</p>
                  <p className="text-gray-900" style={{ fontWeight: 500 }}>${primaMensual.toLocaleString('es-MX', { maximumFractionDigits: 2 })} MXN</p>
                </div>
              )}
              <div>
                <p className="text-gray-500 text-sm mb-1">Total del plazo</p>
                <p style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1c42e8' }}>${primaTotal.toLocaleString('es-MX', { maximumFractionDigits: 2 })} MXN</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-5 border-t-2 border-gray-200 text-center text-gray-500 text-sm">
            <p>Este documento es una póliza de seguro de auto emitida por Auto Seguro</p>
            <p className="mt-2">Fecha de emisión: {new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

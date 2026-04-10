import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { ArrowLeft, ArrowRight, Check, User, Car, FileText, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const PLAZOS = [
  { meses: 1, label: '1 mes' },
  { meses: 3, label: '3 meses' },
  { meses: 6, label: '6 meses' },
  { meses: 12, label: '1 año' },
  { meses: 24, label: '2 años' },
  { meses: 36, label: '3 años' },
];

export function PolizaWizard() {
  const navigate = useNavigate();
  const { clientes, addCliente, getVehiculosByCliente, addVehiculo, addPoliza } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedClienteId, setSelectedClienteId] = useState('');
  const [selectedVehiculoId, setSelectedVehiculoId] = useState('');

  // Step 3 - Cobertura independiente
  const [coverageName, setCoverageName] = useState('');
  const [coverageDescription, setCoverageDescription] = useState('');
  const [paymentFrequency, setPaymentFrequency] = useState<'MONTHLY' | 'ANNUAL'>('ANNUAL');
  const [termMonths, setTermMonths] = useState(12);
  const [prima, setPrima] = useState('');

  const [showNuevoCliente, setShowNuevoCliente] = useState(false);
  const [nuevoClienteNombre, setNuevoClienteNombre] = useState('');
  const [nuevoClienteEmail, setNuevoClienteEmail] = useState('');
  const [nuevoClienteTelefono, setNuevoClienteTelefono] = useState('');
  const [nuevoClienteDireccion, setNuevoClienteDireccion] = useState('');

  const [showNuevoVehiculo, setShowNuevoVehiculo] = useState(false);
  const [nuevoVehiculoMarca, setNuevoVehiculoMarca] = useState('');
  const [nuevoVehiculoModelo, setNuevoVehiculoModelo] = useState('');
  const [nuevoVehiculoAño, setNuevoVehiculoAño] = useState('');
  const [nuevoVehiculoPlacas, setNuevoVehiculoPlacas] = useState('');
  const [nuevoVehiculoVin, setNuevoVehiculoVin] = useState('');

  const vehiculosDelCliente = selectedClienteId ? getVehiculosByCliente(selectedClienteId) : [];
  const selectedCliente = clientes.find(c => c.id === selectedClienteId);
  const selectedVehiculo = vehiculosDelCliente.find(v => v.id === selectedVehiculoId);

  // Fechas calculadas automáticamente
  const today = new Date();
  const fechaInicio = today.toISOString().split('T')[0];
  const fechaFin = (() => {
    const d = new Date(today);
    d.setMonth(d.getMonth() + termMonths);
    return d.toISOString().split('T')[0];
  })();

  // Cálculo de totales
  const primaNum = parseFloat(prima) || 0;
  const primaTotal = paymentFrequency === 'MONTHLY' ? primaNum * termMonths : primaNum;
  const primaMensual = paymentFrequency === 'ANNUAL' ? primaNum / 12 : primaNum;

  const handleCrearCliente = async () => {
    if (!nuevoClienteNombre || !nuevoClienteEmail || !nuevoClienteTelefono || !nuevoClienteDireccion) {
      toast.error('Completa todos los campos del cliente');
      return;
    }
    const cliente = await addCliente({
      nombre: nuevoClienteNombre,
      email: nuevoClienteEmail,
      telefono: nuevoClienteTelefono,
      direccion: nuevoClienteDireccion
    });
    if (cliente) {
      setSelectedClienteId(cliente.id);
      setShowNuevoCliente(false);
      toast.success('Cliente creado');
    }
  };

  const handleCrearVehiculo = async () => {
    if (!nuevoVehiculoMarca || !nuevoVehiculoModelo || !nuevoVehiculoAño || !nuevoVehiculoPlacas || !nuevoVehiculoVin) {
      toast.error('Completa todos los campos del vehículo');
      return;
    }
    const vehiculo = await addVehiculo({
      marca: nuevoVehiculoMarca,
      modelo: nuevoVehiculoModelo,
      año: parseInt(nuevoVehiculoAño),
      placas: nuevoVehiculoPlacas,
      vin: nuevoVehiculoVin,
      clienteId: selectedClienteId
    });
    if (vehiculo) {
      setSelectedVehiculoId(vehiculo.id);
      setShowNuevoVehiculo(false);
      toast.success('Vehículo creado');
    }
  };

  const handleNext = () => {
    if (currentStep === 1 && !selectedClienteId) {
      toast.error('Selecciona un cliente');
      return;
    }
    if (currentStep === 2 && !selectedVehiculoId) {
      toast.error('Selecciona un vehículo');
      return;
    }
    if (currentStep === 3) {
      if (!coverageName.trim()) {
        toast.error('Ingresa un tipo de cobertura');
        return;
      }
      if (!prima || primaNum <= 0) {
        toast.error('Ingresa un precio válido');
        return;
      }
    }
    setCurrentStep(currentStep + 1);
  };

  const handleSubmit = async () => {
    const creada = await addPoliza({
      clienteId: selectedClienteId,
      vehiculoId: selectedVehiculoId,
      coverageName: coverageName.trim(),
      coverageDescription: coverageDescription.trim(),
      paymentFrequency,
      termMonths,
      fechaInicio,
      fechaFin,
      prima: primaNum,
      estado: 'ACTIVA'
    });
    if (creada) {
      toast.success('Póliza emitida exitosamente');
      navigate('/polizas');
      return;
    }
    toast.error('No se pudo emitir la póliza. Revisa los datos e inténtalo de nuevo.');
  };

  const steps = [
    { number: 1, title: 'Cliente', icon: User },
    { number: 2, title: 'Vehículo', icon: Car },
    { number: 3, title: 'Cobertura', icon: FileText },
    { number: 4, title: 'Resumen', icon: Check }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/polizas')}
          className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-foreground mb-2">Nueva Póliza</h1>
          <p className="text-muted-foreground">Sigue los pasos para emitir una nueva póliza</p>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        {/* Steps indicator */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    currentStep >= step.number ? 'text-white' : 'bg-muted text-muted-foreground'
                  }`}
                  style={{ backgroundColor: currentStep >= step.number ? '#1c42e8' : undefined }}
                >
                  <step.icon className="w-6 h-6" />
                </div>
                <p className={`mt-2 text-sm ${currentStep >= step.number ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {step.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-4" style={{ backgroundColor: currentStep > step.number ? '#1c42e8' : '#e5e7eb' }} />
              )}
            </div>
          ))}
        </div>

        <div className="min-h-96">

          {/* PASO 1: Cliente */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <h2 className="text-foreground mb-4">Paso 1: Seleccionar Cliente</h2>
              {!showNuevoCliente ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {clientes.map((cliente) => (
                      <div
                        key={cliente.id}
                        onClick={() => setSelectedClienteId(cliente.id)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedClienteId === cliente.id
                            ? 'border-primary bg-blue-50'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <p className="text-foreground mb-1">{cliente.nombre}</p>
                        <p className="text-muted-foreground text-sm">{cliente.email}</p>
                        <p className="text-muted-foreground text-sm">{cliente.telefono}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <input type="text" placeholder="Nombre completo" value={nuevoClienteNombre} onChange={(e) => setNuevoClienteNombre(e.target.value)} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground" />
                  <input type="email" placeholder="Email" value={nuevoClienteEmail} onChange={(e) => setNuevoClienteEmail(e.target.value)} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground" />
                  <input type="tel" placeholder="Teléfono" value={nuevoClienteTelefono} onChange={(e) => setNuevoClienteTelefono(e.target.value)} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground" />
                  <textarea placeholder="Dirección" value={nuevoClienteDireccion} onChange={(e) => setNuevoClienteDireccion(e.target.value)} rows={3} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none" />
                  <div className="flex gap-3">
                    <button onClick={handleCrearCliente} className="px-6 py-3 rounded-lg text-white transition-all hover:opacity-90" style={{ backgroundColor: '#1c42e8' }}>Crear Cliente</button>
                    <button onClick={() => setShowNuevoCliente(false)} className="px-6 py-3 rounded-lg border border-border text-foreground hover:bg-sidebar-accent transition-colors">Cancelar</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PASO 2: Vehículo */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <h2 className="text-foreground mb-4">Paso 2: Seleccionar Vehículo</h2>
              {vehiculosDelCliente.length === 0 && !showNuevoVehiculo ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">Este cliente no tiene vehículos registrados</p>
                </div>
              ) : !showNuevoVehiculo ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {vehiculosDelCliente.map((vehiculo) => (
                      <div key={vehiculo.id} onClick={() => setSelectedVehiculoId(vehiculo.id)} className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedVehiculoId === vehiculo.id ? 'border-primary bg-blue-50' : 'border-border hover:border-primary/50'}`}>
                        <p className="text-foreground mb-1">{vehiculo.marca} {vehiculo.modelo}</p>
                        <p className="text-muted-foreground text-sm">Año: {vehiculo.año}</p>
                        <p className="text-muted-foreground text-sm">Placas: {vehiculo.placas}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Marca" value={nuevoVehiculoMarca} onChange={(e) => setNuevoVehiculoMarca(e.target.value)} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground" />
                    <input type="text" placeholder="Modelo" value={nuevoVehiculoModelo} onChange={(e) => setNuevoVehiculoModelo(e.target.value)} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="number" placeholder="Año" value={nuevoVehiculoAño} onChange={(e) => setNuevoVehiculoAño(e.target.value)} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground" />
                    <input type="text" placeholder="Placas" value={nuevoVehiculoPlacas} onChange={(e) => setNuevoVehiculoPlacas(e.target.value.toUpperCase())} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground" />
                  </div>
                  <input type="text" placeholder="VIN" value={nuevoVehiculoVin} onChange={(e) => setNuevoVehiculoVin(e.target.value.toUpperCase())} maxLength={17} className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground" />
                  <div className="flex gap-3">
                    <button onClick={handleCrearVehiculo} className="px-6 py-3 rounded-lg text-white transition-all hover:opacity-90" style={{ backgroundColor: '#1c42e8' }}>Crear Vehículo</button>
                    <button onClick={() => setShowNuevoVehiculo(false)} className="px-6 py-3 rounded-lg border border-border text-foreground hover:bg-sidebar-accent transition-colors">Cancelar</button>
                  </div>  
                </div>
              )}
            </div>
          )}

          {/* PASO 3: Cobertura independiente */}
          {currentStep === 3 && (
            <div className="space-y-6 max-w-2xl">
              <h2 className="text-foreground mb-4">Paso 3: Datos de la Cobertura</h2>

              {/* Tipo de cobertura (Input libre) */}
              <div>
                <label className="block text-foreground mb-2">Tipo de Cobertura *</label>
                <input
                  type="text"
                  value={coverageName}
                  onChange={(e) => setCoverageName(e.target.value)}
                  placeholder="Ej: Cobertura Amplia, Responsabilidad Civil..."
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                />
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-foreground mb-2">Descripción (opcional)</label>
                <textarea
                  value={coverageDescription}
                  onChange={(e) => setCoverageDescription(e.target.value)}
                  placeholder="Describe qué incluye esta cobertura..."
                  rows={3}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none"
                />
              </div>

              {/* Plazo */}
              <div>
                <label className="block text-foreground mb-3">
                  <Calendar className="inline w-4 h-4 mr-1" />
                  Plazo de la Póliza
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {PLAZOS.map((p) => (
                    <button
                      key={p.meses}
                      type="button"
                      onClick={() => setTermMonths(p.meses)}
                      className={`py-2.5 px-3 rounded-lg border-2 text-sm font-medium transition-all ${
                        termMonths === p.meses
                          ? 'text-white border-transparent'
                          : 'border-border text-foreground hover:border-primary/50'
                      }`}
                      style={{ backgroundColor: termMonths === p.meses ? '#1c42e8' : undefined }}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Frecuencia de pago */}
              <div>
                <label className="block text-foreground mb-3">Frecuencia de Pago</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['MONTHLY', 'ANNUAL'] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setPaymentFrequency(freq)}
                      className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all ${
                        paymentFrequency === freq
                          ? 'text-white border-transparent'
                          : 'border-border text-foreground hover:border-primary/50'
                      }`}
                      style={{ backgroundColor: paymentFrequency === freq ? '#1c42e8' : undefined }}
                    >
                      {freq === 'MONTHLY' ? '📅 Mensual' : '📆 Anual'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Precio */}
              <div>
                <label className="block text-foreground mb-2">
                  Precio {paymentFrequency === 'MONTHLY' ? 'mensual' : 'anual'} (MXN) *
                </label>
                <input
                  type="number"
                  value={prima}
                  onChange={(e) => setPrima(e.target.value)}
                  placeholder={paymentFrequency === 'MONTHLY' ? '1,500' : '18,000'}
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                />
              </div>

              {/* Preview de fechas y precio */}
              {primaNum > 0 && (
                <div className="bg-background rounded-lg p-4 border border-border space-y-2">
                  <p className="text-sm text-muted-foreground">Vista previa</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Inicio</p>
                      <p className="text-foreground font-medium">{new Date(fechaInicio).toLocaleDateString('es-MX')}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Vencimiento</p>
                      <p className="text-foreground font-medium">{new Date(fechaFin).toLocaleDateString('es-MX')}</p>
                    </div>
                    {paymentFrequency === 'ANNUAL' && (
                      <>
                        <div>
                          <p className="text-muted-foreground">Prima mensual equiv.</p>
                          <p className="text-foreground font-medium">${primaMensual.toLocaleString('es-MX', { maximumFractionDigits: 2 })}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total del plazo</p>
                          <p className="font-semibold" style={{ color: '#1c42e8' }}>${(primaNum * (termMonths / 12)).toLocaleString('es-MX', { maximumFractionDigits: 2 })}</p>
                        </div>
                      </>
                    )}
                    {paymentFrequency === 'MONTHLY' && (
                      <>
                        <div>
                          <p className="text-muted-foreground">Pago mensual</p>
                          <p className="text-foreground font-medium">${primaNum.toLocaleString('es-MX')}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total del plazo</p>
                          <p className="font-semibold" style={{ color: '#1c42e8' }}>${primaTotal.toLocaleString('es-MX')}</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PASO 4: Resumen y confirmación */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-foreground mb-4">Paso 4: Confirmación</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Cliente */}
                <div className="bg-background rounded-lg p-5 border border-border">
                  <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Cliente</h3>
                  <p className="text-foreground font-medium">{selectedCliente?.nombre}</p>
                  <p className="text-muted-foreground text-sm">{selectedCliente?.email}</p>
                  <p className="text-muted-foreground text-sm">{selectedCliente?.telefono}</p>
                  <p className="text-muted-foreground text-sm">{selectedCliente?.direccion}</p>
                </div>

                {/* Vehículo */}
                <div className="bg-background rounded-lg p-5 border border-border">
                  <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Vehículo</h3>
                  <p className="text-foreground font-medium">{selectedVehiculo?.marca} {selectedVehiculo?.modelo} ({selectedVehiculo?.año})</p>
                  <p className="text-muted-foreground text-sm">Placas: {selectedVehiculo?.placas}</p>
                  <p className="text-muted-foreground text-sm">VIN: {selectedVehiculo?.vin}</p>
                </div>

                {/* Cobertura */}
                <div className="bg-background rounded-lg p-5 border border-border">
                  <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Cobertura</h3>
                  <p className="text-foreground font-medium">{coverageName}</p>
                  {coverageDescription && <p className="text-muted-foreground text-sm mt-1">{coverageDescription}</p>}
                  <p className="text-sm mt-2 text-muted-foreground">
                    Plazo: <span className="text-foreground">{PLAZOS.find(p => p.meses === termMonths)?.label}</span>
                    {' · '}
                    Pago: <span className="text-foreground">{paymentFrequency === 'MONTHLY' ? 'Mensual' : 'Anual'}</span>
                  </p>
                </div>

                {/* Financiero */}
                <div className="bg-background rounded-lg p-5 border border-border">
                  <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Resumen Financiero</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vigencia</span>
                      <span className="text-foreground">{new Date(fechaInicio).toLocaleDateString('es-MX')} – {new Date(fechaFin).toLocaleDateString('es-MX')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Prima {paymentFrequency === 'MONTHLY' ? 'mensual' : 'anual'}</span>
                      <span className="text-foreground">${primaNum.toLocaleString('es-MX')}</span>
                    </div>
                    {paymentFrequency === 'ANNUAL' && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Equiv. mensual</span>
                        <span className="text-foreground">${primaMensual.toLocaleString('es-MX', { maximumFractionDigits: 2 })}</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-border">
                      <span className="font-semibold text-foreground">Total del plazo</span>
                      <span className="font-bold text-lg" style={{ color: '#1c42e8' }}>
                        ${(paymentFrequency === 'MONTHLY' ? primaTotal : primaNum * (termMonths / 12)).toLocaleString('es-MX', { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Navegación */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground hover:bg-sidebar-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-5 h-5" />
            Anterior
          </button>

          {currentStep < 4 ? (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#1c42e8' }}
            >
              Siguiente
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#10b981' }}
            >
              <Check className="w-5 h-5" />
              Emitir Póliza
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

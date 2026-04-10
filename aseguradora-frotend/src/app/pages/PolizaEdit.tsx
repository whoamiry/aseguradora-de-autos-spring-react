import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const PLAZOS = [
  { meses: 1, label: '1 mes' },
  { meses: 3, label: '3 meses' },
  { meses: 6, label: '6 meses' },
  { meses: 12, label: '1 año' },
  { meses: 24, label: '2 años' },
  { meses: 36, label: '3 años' },
];

export function PolizaEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPoliza, updatePoliza } = useApp();

  const [coverageName, setCoverageName] = useState('');
  const [coverageDescription, setCoverageDescription] = useState('');
  const [paymentFrequency, setPaymentFrequency] = useState<'MONTHLY' | 'ANNUAL'>('ANNUAL');
  const [termMonths, setTermMonths] = useState(12);
  const [prima, setPrima] = useState('');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');

  useEffect(() => {
    if (id) {
      const poliza = getPoliza(id);
      if (poliza) {
        setCoverageName(poliza.coverageName || '');
        setCoverageDescription(poliza.coverageDescription || '');
        setPaymentFrequency(poliza.paymentFrequency || 'ANNUAL');
        setTermMonths(poliza.termMonths || 12);
        setPrima(String(poliza.prima));
        setFechaInicio(poliza.fechaInicio);
        setFechaFin(poliza.fechaFin);
      }
    }
  }, [id, getPoliza]);

  const handleFechaInicioChange = (dateStr: string) => {
    setFechaInicio(dateStr);
    if (dateStr) {
      const date = new Date(dateStr);
      if (!isNaN(date.getTime())) {
        date.setMonth(date.getMonth() + termMonths);
        setFechaFin(date.toISOString().split('T')[0]);
      }
    }
  };

  const handleTermChange = (meses: number) => {
    setTermMonths(meses);
    if (fechaInicio) {
      const date = new Date(fechaInicio);
      if (!isNaN(date.getTime())) {
        date.setMonth(date.getMonth() + meses);
        setFechaFin(date.toISOString().split('T')[0]);
      }
    }
  };

  const primaNum = parseFloat(prima) || 0;
  const primaMensual = paymentFrequency === 'ANNUAL' ? primaNum / 12 : primaNum;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coverageName.trim() || !fechaInicio || !fechaFin || !prima) {
      toast.error('Completa todos los campos');
      return;
    }
    if (id) {
      await updatePoliza(id, {
        coverageName: coverageName.trim(),
        coverageDescription: coverageDescription.trim(),
        paymentFrequency,
        termMonths,
        fechaInicio,
        fechaFin,
        prima: primaNum
      });
      toast.success('Póliza actualizada');
      navigate(`/polizas/${id}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(`/polizas/${id}`)} className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-foreground mb-2">Editar Póliza</h1>
          <p className="text-muted-foreground">Actualiza los datos de la cobertura</p>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">

          <div>
            <label className="block text-foreground mb-2">Tipo de Cobertura *</label>
            <input
              type="text"
              value={coverageName}
              onChange={(e) => setCoverageName(e.target.value)}
              placeholder="Ej: Cobertura Amplia, Responsabilidad Civil..."
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              required
            />
          </div>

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
                  onClick={() => handleTermChange(p.meses)}
                  className={`py-2.5 px-3 rounded-lg border-2 text-sm font-medium transition-all ${
                    termMonths === p.meses ? 'text-white border-transparent' : 'border-border text-foreground hover:border-primary/50'
                  }`}
                  style={{ backgroundColor: termMonths === p.meses ? '#1c42e8' : undefined }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-foreground mb-3">Frecuencia de Pago</label>
            <div className="grid grid-cols-2 gap-3">
              {(['MONTHLY', 'ANNUAL'] as const).map((freq) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setPaymentFrequency(freq)}
                  className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all ${
                    paymentFrequency === freq ? 'text-white border-transparent' : 'border-border text-foreground hover:border-primary/50'
                  }`}
                  style={{ backgroundColor: paymentFrequency === freq ? '#1c42e8' : undefined }}
                >
                  {freq === 'MONTHLY' ? '📅 Mensual' : '📆 Anual'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-foreground mb-2">Fecha de Inicio</label>
              <input
                type="date"
                value={fechaInicio}
                onChange={(e) => handleFechaInicioChange(e.target.value)}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                required
              />
            </div>
            <div>
              <label className="block text-foreground mb-2">Fecha de Fin</label>
              <input
                type="date"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                required
              />
            </div>
          </div>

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
              required
            />
            {primaNum > 0 && paymentFrequency === 'ANNUAL' && (
              <p className="text-sm text-muted-foreground mt-1">
                Equivale a ${primaMensual.toLocaleString('es-MX', { maximumFractionDigits: 2 })} /mes
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <button type="submit" className="px-6 py-3 rounded-lg text-white transition-all hover:opacity-90" style={{ backgroundColor: '#1c42e8' }}>
              Actualizar Póliza
            </button>
            <button type="button" onClick={() => navigate(`/polizas/${id}`)} className="px-6 py-3 rounded-lg border border-border text-foreground hover:bg-sidebar-accent transition-colors">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

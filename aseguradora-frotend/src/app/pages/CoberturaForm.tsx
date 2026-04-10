import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';

export function CoberturaForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addCobertura, updateCobertura, getCobertura } = useApp();
  const isEdit = !!id;

  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precioBase, setPrecioBase] = useState('');
  const [activa, setActiva] = useState(true);

  useEffect(() => {
    if (isEdit && id) {
      const c = getCobertura(id);
      if (c) {
        setNombre(c.nombre);
        setDescripcion(c.descripcion || '');
        setPrecioBase(String(c.precioBase ?? ''));
        setActiva(Boolean(c.activa));
      }
    }
  }, [id, isEdit, getCobertura]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const precio = Number(precioBase);
    if (!Number.isFinite(precio) || precio <= 0) {
      toast.error('El precio base debe ser un número mayor a 0');
      return;
    }

    if (isEdit && id) {
      await updateCobertura(id, { nombre, descripcion, precioBase: precio, activa });
      toast.success('Cobertura actualizada');
    } else {
      const creada = await addCobertura({ nombre, descripcion, precioBase: precio, activa });
      if (!creada) return;
      toast.success('Cobertura creada');
    }

    navigate('/coberturas');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/coberturas')}
          className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-foreground mb-2">{isEdit ? 'Editar Cobertura' : 'Nueva Cobertura'}</h1>
          <p className="text-muted-foreground">
            {isEdit ? 'Actualiza los datos de la cobertura' : 'Crea una cobertura para usarla en pólizas'}
          </p>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
          <div>
            <label className="block text-foreground mb-2">Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Amplia"
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              required
            />
          </div>

          <div>
            <label className="block text-foreground mb-2">Descripción</label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Detalles de la cobertura..."
              rows={3}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-foreground mb-2">Precio base (MXN)</label>
              <input
                type="number"
                value={precioBase}
                onChange={(e) => setPrecioBase(e.target.value)}
                placeholder="1200"
                min="0"
                step="0.01"
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                required
              />
            </div>

            <div className="flex items-center gap-3 pt-8">
              <input
                id="activa"
                type="checkbox"
                checked={activa}
                onChange={(e) => setActiva(e.target.checked)}
                className="h-4 w-4"
              />
              <label htmlFor="activa" className="text-foreground">
                Activa
              </label>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-6 py-3 rounded-lg text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#1c42e8' }}
            >
              {isEdit ? 'Actualizar Cobertura' : 'Crear Cobertura'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/coberturas')}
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


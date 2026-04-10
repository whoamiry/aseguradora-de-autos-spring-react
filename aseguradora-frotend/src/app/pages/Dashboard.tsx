import { useApp } from '../context/AppContext';
import { FileText, CheckCircle, XCircle, Clock } from 'lucide-react';

export function Dashboard() {
  const { polizas } = useApp();

  const totalPolizas = polizas.length;
  const polizasActivas = polizas.filter(p => p.estado === 'ACTIVA').length;
  const polizasCanceladas = polizas.filter(p => p.estado === 'CANCELADA').length;

  const proximasVencer = polizas.filter(p => {
    if (p.estado !== 'ACTIVA') return false;
    const fechaFin = new Date(p.fechaFin);
    const hoy = new Date();
    const diasDiferencia = Math.ceil((fechaFin.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));
    return diasDiferencia <= 30 && diasDiferencia > 0;
  }).length;

  const stats = [
    {
      title: 'Total Pólizas',
      value: totalPolizas,
      icon: FileText,
      color: '#1c42e8',
      bgColor: '#e8eeff'
    },
    {
      title: 'Pólizas Activas',
      value: polizasActivas,
      icon: CheckCircle,
      color: '#10b981',
      bgColor: '#d1fae5'
    },
    {
      title: 'Canceladas',
      value: polizasCanceladas,
      icon: XCircle,
      color: '#dc2626',
      bgColor: '#fee2e2'
    },
    {
      title: 'Próximas a Vencer',
      value: proximasVencer,
      icon: Clock,
      color: '#f59e0b',
      bgColor: '#fef3c7'
    }
  ];

  const polizasRecientes = polizas.slice().sort((a, b) =>
    new Date(b.fechaInicio).getTime() - new Date(a.fechaInicio).getTime()
  ).slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Resumen general del sistema</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: stat.bgColor }}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
            </div>
            <h3 className="text-muted-foreground mb-1">{stat.title}</h3>
            <p className="text-foreground" style={{ fontSize: '2rem', fontWeight: 600 }}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-foreground mb-4">Pólizas Recientes</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground">Número</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Cobertura</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Fecha Inicio</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Prima</th>
                <th className="text-left py-3 px-4 text-muted-foreground">Estado</th>
              </tr>
            </thead>
            <tbody>
              {polizasRecientes.map((poliza) => (
                <tr key={poliza.id} className="border-b border-border hover:bg-sidebar-accent">
                  <td className="py-3 px-4 text-foreground">{poliza.numero}</td>
                  <td className="py-3 px-4 text-foreground">{poliza.coverageName || 'Desconocida'}</td>
                  <td className="py-3 px-4 text-foreground">
                    {new Date(poliza.fechaInicio).toLocaleDateString('es-MX')}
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

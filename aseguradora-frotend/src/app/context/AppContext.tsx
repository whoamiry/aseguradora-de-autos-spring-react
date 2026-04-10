import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { toast } from 'sonner';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081/api';

interface User {
  id: string;
  name: string;
  email: string;
  token?: string;
}

interface Cliente {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
}

interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  año: number;
  placas: string;
  vin: string;
  clienteId: string;
}

interface Poliza {
  id: string;
  numero: string;
  clienteId: string;
  vehiculoId: string;
  // Cobertura ahora es independiente por póliza
  coverageName: string;
  coverageDescription?: string;
  paymentFrequency: 'MONTHLY' | 'ANNUAL';
  termMonths: number;
  fechaInicio: string;
  fechaFin: string;
  prima: number;
  estado: 'ACTIVA' | 'CANCELADA';
}

interface Cobertura {
  id: string;
  nombre: string;
  descripcion?: string;
  precioBase: number;
  activa: boolean;
}

interface AppContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  clientes: Cliente[];
  addCliente: (cliente: Omit<Cliente, 'id'>) => Promise<Cliente | undefined>;
  updateCliente: (id: string, cliente: Partial<Cliente>) => Promise<void>;
  deleteCliente: (id: string) => Promise<void>;
  getCliente: (id: string) => Cliente | undefined;
  vehiculos: Vehiculo[];
  addVehiculo: (vehiculo: Omit<Vehiculo, 'id'>) => Promise<Vehiculo | undefined>;
  updateVehiculo: (id: string, vehiculo: Partial<Vehiculo>) => Promise<void>;
  deleteVehiculo: (id: string) => Promise<void>;
  getVehiculo: (id: string) => Vehiculo | undefined;
  getVehiculosByCliente: (clienteId: string) => Vehiculo[];
  polizas: Poliza[];
  addPoliza: (poliza: Omit<Poliza, 'id' | 'numero'>) => Promise<Poliza | undefined>;
  updatePoliza: (id: string, poliza: Partial<Poliza>) => Promise<void>;
  deletePoliza: (id: string) => Promise<void>;
  cancelPoliza: (id: string) => Promise<void>;
  getPoliza: (id: string) => Poliza | undefined;
  coberturas: Cobertura[];
  addCobertura: (cobertura: Omit<Cobertura, 'id'>) => Promise<Cobertura | undefined>;
  updateCobertura: (id: string, cobertura: Partial<Cobertura>) => Promise<void>;
  deleteCobertura: (id: string) => Promise<void>;
  getCobertura: (id: string) => Cobertura | undefined;
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      try {
        return { ...JSON.parse(savedUser), token };
      } catch (e) {
        return null;
      }
    }
    return null;
  });
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
  const [polizas, setPolizas] = useState<Poliza[]>([]);
  const [coberturas, setCoberturas] = useState<Cobertura[]>([
    { id: '1', nombre: 'Responsabilidad Civil', descripcion: 'Cobertura básica para daños a terceros', precioBase: 1200, activa: true },
    { id: '2', nombre: 'Limitada', descripcion: 'Incluye robo total y responsabilidad civil', precioBase: 2500, activa: true },
    { id: '3', nombre: 'Amplia', descripcion: 'Cobertura total incluyendo daños materiales', precioBase: 4500, activa: true }
  ]);

  // Función genérica para peticiones protegidas
  const fetchAuth = async (url: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
    const res = await fetch(`${API_URL}${url}`, { ...options, headers });
    if (!res.ok) throw new Error(`HTTP ${res.status} en ${url}`);
    return res;
  };

  const loadData = async () => {
    try {
      // Clientes
      const resC = await fetchAuth('/clients');
      const dataC = await resC.json();
      setClientes(dataC.map((c: any) => ({
        id: c.id,
        nombre: c.fullName,
        email: c.email,
        telefono: c.phone,
        direccion: c.address
      })));

      // Vehículos
      const resV = await fetchAuth('/vehicles');
      const dataV = await resV.json();
      setVehiculos(dataV.map((v: any) => ({
        id: v.id,
        marca: v.brand,
        modelo: v.model,
        año: v.year,
        placas: v.plates,
        vin: v.vin,
        clienteId: v.clientId ?? v.client?.id ?? ''
      })));

      // Pólizas
      const resP = await fetchAuth('/policies');
      const dataP = await resP.json();
      setPolizas(dataP.map((p: any) => ({
        id: p.id,
        numero: p.policyNumber,
        clienteId: p.client ? p.client.id : p.clientId,
        vehiculoId: p.vehicle ? p.vehicle.id : p.vehicleId,
        coverageName: p.coverageName || '',
        coverageDescription: p.coverageDescription || '',
        paymentFrequency: p.paymentFrequency || 'ANNUAL',
        termMonths: p.termMonths || 12,
        fechaInicio: p.startDate,
        fechaFin: p.endDate,
        prima: p.premium,
        estado: p.status === 'ACTIVE' ? 'ACTIVA' : 'CANCELADA'
      })));

    } catch (error) {
      console.error('Error cargando iniciales', error);
    }
  };

  useEffect(() => {
    if (user?.token) {
      loadData();
    }
  }, [user?.token]);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('token', data.token);

        const resU = await fetch(`${API_URL}/admin-users`, {
          headers: { Authorization: `Bearer ${data.token}` }
        });
        const users = await resU.json();
        const me = users.find((u: any) => u.email === email);
        const userData = {
          id: me ? me.id : '1',
          name: me ? me.fullName : 'Admin',
          email: email
        };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser({ ...userData, token: data.token });
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_URL}/admin-users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: name, email, password })
      });
      return res.ok;
    } catch (error) {
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setClientes([]);
    setVehiculos([]);
    setPolizas([]);
  };

  const refreshData = async () => {
    await loadData();
  };

  const addCliente = async (cliente: Omit<Cliente, 'id'>) => {
    try {
      const res = await fetchAuth('/clients', {
        method: 'POST',
        body: JSON.stringify({
          fullName: cliente.nombre,
          email: cliente.email,
          phone: cliente.telefono,
          address: cliente.direccion,
          rfc: `RFC-${Date.now()}`
        })
      });
      const data = await res.json();
      const newC = { id: data.id, nombre: data.fullName, email: data.email, telefono: data.phone, direccion: data.address };
      setClientes([...clientes, newC]);
      return newC;
    } catch (error) {
      toast.error('Error creando cliente');
    }
  };

  const updateCliente = async (id: string, clienteData: Partial<Cliente>) => {
    try {
      const existente = clientes.find(c => c.id === id);
      await fetchAuth(`/clients/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          fullName: clienteData.nombre || existente?.nombre,
          email: clienteData.email || existente?.email,
          phone: clienteData.telefono || existente?.telefono,
          address: clienteData.direccion || existente?.direccion,
          rfc: `RFC-${id}`
        })
      });
      setClientes(clientes.map(c => c.id === id ? { ...c, ...clienteData } : c));
    } catch (error) {
      toast.error('Error actualizando cliente');
    }
  };

  const deleteCliente = async (id: string) => {
    try {
      await fetchAuth(`/clients/${id}`, { method: 'DELETE' });
      setClientes(clientes.filter(c => c.id !== id));
    } catch (error) {
      toast.error('Error eliminando cliente');
    }
  };

  const getCliente = (id: string) => clientes.find(c => c.id === id);

  const addVehiculo = async (vehiculo: Omit<Vehiculo, 'id'>) => {
    try {
      const res = await fetchAuth('/vehicles', {
        method: 'POST',
        body: JSON.stringify({
          clientId: vehiculo.clienteId,
          brand: vehiculo.marca,
          model: vehiculo.modelo,
          year: vehiculo.año,
          plates: vehiculo.placas,
          vin: vehiculo.vin,
          color: 'N/A'
        })
      });
      const data = await res.json();
      const newV = { ...vehiculo, id: data.id };
      setVehiculos([...vehiculos, newV]);
      return newV;
    } catch (error) {
      toast.error('Error creando vehículo');
    }
  };

  const updateVehiculo = async (id: string, vehiculoData: Partial<Vehiculo>) => {
    try {
      const e = vehiculos.find(v => v.id === id);
      await fetchAuth(`/vehicles/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          clientId: vehiculoData.clienteId || e?.clienteId,
          brand: vehiculoData.marca || e?.marca,
          model: vehiculoData.modelo || e?.modelo,
          year: vehiculoData.año || e?.año,
          plates: vehiculoData.placas || e?.placas,
          vin: vehiculoData.vin || e?.vin,
          color: 'N/A'
        })
      });
      setVehiculos(vehiculos.map(v => v.id === id ? { ...v, ...vehiculoData } : v));
    } catch (error) {
      toast.error('Error actualizando vehículo');
    }
  };

  const deleteVehiculo = async (id: string) => {
    try {
      await fetchAuth(`/vehicles/${id}`, { method: 'DELETE' });
      setVehiculos(vehiculos.filter(v => v.id !== id));
    } catch (error) {
      toast.error('Error eliminando vehículo');
    }
  };

  const getVehiculo = (id: string) => vehiculos.find(v => v.id === id);
  const getVehiculosByCliente = (clienteId: string) => vehiculos.filter(v => v.clienteId === clienteId);

  const addPoliza = async (polizaData: Omit<Poliza, 'id' | 'numero'>) => {
    try {
      const payload = {
        clientId: polizaData.clienteId,
        vehicleId: polizaData.vehiculoId,
        createdById: user?.id || '00000000-0000-0000-0000-000000000000',
        coverageName: polizaData.coverageName,
        coverageDescription: polizaData.coverageDescription || '',
        paymentFrequency: polizaData.paymentFrequency,
        termMonths: polizaData.termMonths,
        startDate: polizaData.fechaInicio,
        endDate: polizaData.fechaFin,
        premium: polizaData.prima,
        status: polizaData.estado === 'ACTIVA' ? 'ACTIVE' : 'CANCELLED',
        notes: ''
      };

      const res = await fetchAuth('/policies', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      const newP: Poliza = { ...polizaData, id: data.id, numero: data.policyNumber };
      setPolizas([...polizas, newP]);
      return newP;
    } catch (error) {
      console.error('Error creando póliza:', error);
      const msg = error instanceof Error ? error.message : 'Error creando póliza';
      toast.error(`Error creando póliza: ${msg}`);
    }
  };

  const updatePoliza = async (id: string, polizaData: Partial<Poliza>) => {
    try {
      const e = polizas.find(p => p.id === id);
      let finalStatus: string = polizaData.estado || e?.estado || 'ACTIVA';
      if (finalStatus === 'ACTIVA') finalStatus = 'ACTIVE';
      if (finalStatus === 'CANCELADA') finalStatus = 'CANCELLED';

      await fetchAuth(`/policies/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          clientId: polizaData.clienteId || e?.clienteId,
          vehicleId: polizaData.vehiculoId || e?.vehiculoId,
          createdById: user?.id,
          coverageName: polizaData.coverageName || e?.coverageName,
          coverageDescription: polizaData.coverageDescription ?? e?.coverageDescription ?? '',
          paymentFrequency: polizaData.paymentFrequency || e?.paymentFrequency || 'ANNUAL',
          termMonths: polizaData.termMonths || e?.termMonths || 12,
          startDate: polizaData.fechaInicio || e?.fechaInicio,
          endDate: polizaData.fechaFin || e?.fechaFin,
          premium: polizaData.prima || e?.prima,
          status: finalStatus
        })
      });
      setPolizas(polizas.map(p => p.id === id ? { ...p, ...polizaData } : p));
    } catch (error) {
      toast.error('Error actualizando póliza');
    }
  };

  const deletePoliza = async (id: string) => {
    try {
      await fetchAuth(`/policies/${id}`, { method: 'DELETE' });
      setPolizas(polizas.filter(p => p.id !== id));
    } catch (error) {
      toast.error('Error eliminando póliza');
    }
  };

  const cancelPoliza = async (id: string) => {
    try {
      await updatePoliza(id, { estado: 'CANCELADA' });
    } catch (error) {}
  };

  const getPoliza = (id: string) => polizas.find(p => p.id === id);

  // Coberturas (Locales por ahora)
  const addCobertura = async (cob: Omit<Cobertura, 'id'>) => {
    const newC = { ...cob, id: Math.random().toString(36).substr(2, 9) };
    setCoberturas([...coberturas, newC]);
    return newC;
  };

  const updateCobertura = async (id: string, cobData: Partial<Cobertura>) => {
    setCoberturas(coberturas.map(c => c.id === id ? { ...c, ...cobData } : c));
  };

  const deleteCobertura = async (id: string) => {
    setCoberturas(coberturas.filter(c => c.id !== id));
  };

  const getCobertura = (id: string) => coberturas.find(c => c.id === id);

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        clientes,
        addCliente,
        updateCliente,
        deleteCliente,
        getCliente,
        vehiculos,
        addVehiculo,
        updateVehiculo,
        deleteVehiculo,
        getVehiculo,
        getVehiculosByCliente,
        polizas,
        addPoliza,
        updatePoliza,
        deletePoliza,
        cancelPoliza,
        getPoliza,
        coberturas,
        addCobertura,
        updateCobertura,
        deleteCobertura,
        getCobertura,
        refreshData
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

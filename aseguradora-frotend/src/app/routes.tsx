import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { ClientesList } from './pages/ClientesList';
import { ClienteForm } from './pages/ClienteForm';
import { ClienteDetail } from './pages/ClienteDetail';
import { VehiculosList } from './pages/VehiculosList';
import { VehiculoForm } from './pages/VehiculoForm';
import { PolizasList } from './pages/PolizasList';
import { PolizaWizard } from './pages/PolizaWizard';
import { PolizaDetail } from './pages/PolizaDetail';
import { PolizaEdit } from './pages/PolizaEdit';
import { PolizaPrint } from './pages/PolizaPrint';

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: Login
  },
  {
    path: '/register',
    Component: Register
  },
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />
      },
      {
        path: 'dashboard',
        Component: Dashboard
      },
      {
        path: 'clientes',
        Component: ClientesList
      },
      {
        path: 'clientes/nuevo',
        Component: ClienteForm
      },
      {
        path: 'clientes/:id',
        Component: ClienteDetail
      },
      {
        path: 'clientes/:id/editar',
        Component: ClienteForm
      },
      {
        path: 'vehiculos',
        Component: VehiculosList
      },
      {
        path: 'vehiculos/nuevo',
        Component: VehiculoForm
      },
      {
        path: 'vehiculos/:id/editar',
        Component: VehiculoForm
      },
      {
        path: 'polizas',
        Component: PolizasList
      },
      {
        path: 'polizas/nueva',
        Component: PolizaWizard
      },
      {
        path: 'polizas/:id',
        Component: PolizaDetail
      },
      {
        path: 'polizas/:id/editar',
        Component: PolizaEdit
      },
      {
        path: 'polizas/:id/imprimir',
        Component: PolizaPrint
      }
    ]
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />
  }
]);

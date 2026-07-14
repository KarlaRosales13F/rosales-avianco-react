import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from '../pages/public/HomePage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { DashboardPage } from '../pages/private/DashboardPage';
import { VuelosPage } from '../pages/private/VuelosPage';
import { ReservasPage } from '../pages/private/ReservasPage';
import { PasajerosPage } from '../pages/private/PasajerosPage';
import { AeropuertosPage } from '../pages/private/AeropuertosPage';
import { AeronavesPage } from '../pages/private/AeronavesPage';
import { TripulacionPage } from '../pages/private/TripulacionPage';
import { FacturasPage } from '../pages/private/FacturasPage';
import { PagosPage } from '../pages/private/PagosPage';
import { PrivateLayout } from '../components/PrivateLayout';
import { PrivateRoute } from './PrivateRoute';
import { StaffRoute } from './StaffRoute';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Rutas privadas (requieren token) */}
        <Route element={<PrivateRoute />}>
          <Route element={<PrivateLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/vuelos" element={<VuelosPage />} />
            <Route path="/reservas" element={<ReservasPage />} />
            <Route path="/pasajeros" element={<PasajerosPage />} />
            <Route path="/aeropuertos" element={<AeropuertosPage />} />
            <Route path="/aeronaves" element={<AeronavesPage />} />
            <Route path="/facturas" element={<FacturasPage />} />
            <Route path="/pagos" element={<PagosPage />} />

            {/* Solo staff */}
            <Route element={<StaffRoute />}>
              <Route path="/tripulacion" element={<TripulacionPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

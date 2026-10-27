import './App.css'

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Guardaparques from './pages/Guardaparques';
import Parques from './pages/Parques';

import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import ParqueDetail from './pages/ParqueDetail';
import ParqueForm from './pages/ParqueForm';
import GuardaparqueDetail from './pages/GuardaparqueDetail';
import GuardaparqueForm from './pages/GuardaparqueForm';
import Login from './pages/Login';
import { ProtectedRoute } from './components/route/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
        
            <Route index element={<Dashboard />} />

            {/* RUTAS DE PARQUES (Orden correcto: estáticas primero, luego dinámicas) */}
            <Route path="parques" element={<Parques />} />
            <Route path="parques/nuevo" element={<ParqueForm />} />
            <Route path="parques/:id/editar" element={<ParqueForm />} />
            <Route path="parques/:id" element={<ParqueDetail />} />

            {/* RUTAS DE GUARDAPARQUES (Orden correcto: estáticas primero, luego dinámicas) */}
            <Route path="guardaparques" element={<Guardaparques />} />
            <Route path="guardaparques/nuevo" element={<GuardaparqueForm />} />
            <Route path="guardaparques/:id/editar" element={<GuardaparqueForm />} />
            <Route path="guardaparques/:id" element={<GuardaparqueDetail />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/guardaparques" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
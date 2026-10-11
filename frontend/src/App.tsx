import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Guardaparques from './pages/Guardaparques';
import Parques from './pages/Parques';

import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import ParqueDetail from './pages/ParqueDetail';
import ParqueForm from './pages/ParqueForm';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="parques" element={<Parques />} />
          <Route path="parques/:id" element={<ParqueDetail />} />
          <Route path="parques/:id/editar" element={<ParqueForm />} />
          <Route path="parques/nuevo" element={<ParqueForm />} />
          <Route path="guardaparques" element={<Guardaparques />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
  
}

export default App

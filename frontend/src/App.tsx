import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Guardaparques from './pages/Guardaparques';
import Parques from './pages/Parques';
import { Dashboard } from '@mui/icons-material';
import Layout from './pages/Layout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="parques" element={<Parques />} />
          <Route path="guardaparques" element={<Guardaparques />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
  
}

export default App

import axios from 'axios';

const API_URL = 'http://localhost:8080/api/reportes'; 

export const reporteService = {
  obtenerEstadisticasGenerales: async () => {
    const response = await axios.get(`${API_URL}/dashboard`);
    return response.data;
  },
  obtenerDistribucionPorSexo: async () => {
    const response = await axios.get(`${API_URL}/guardaparques-por-sexo`);
    return response.data;
  },
  obtenerCantidadPorParque: async () => {
    const response = await axios.get(`${API_URL}/guardaparques-por-parque`);
    return response.data;
  },
  obtenerParquesPorTipo: async () => {
    const response = await axios.get(`${API_URL}/parques-por-tipo`);
    return response.data;
  },
  obtenerCantidadPorUbicacion: async () => {
    const response = await axios.get(`${API_URL}/guardaparques-por-ubicacion`);
    return response.data;
  },
};
import api from './Api';

export const reporteService = {
  obtenerEstadisticasGenerales: async () => {
    const response = await api.get(`/reportes/dashboard`);
    return response.data;
  },
  obtenerDistribucionPorSexo: async () => {
    const response = await api.get(`/reportes/guardaparques-por-sexo`);
    return response.data;
  },
  obtenerCantidadPorParque: async () => {
    const response = await api.get(`/reportes/guardaparques-por-parque`);
    return response.data;
  },
  obtenerParquesPorTipo: async () => {
    const response = await api.get(`/reportes/parques-por-tipo`);
    return response.data;
  },
  obtenerCantidadPorUbicacion: async () => {
    const response = await api.get(`/reportes/guardaparques-por-ubicacion`);
    return response.data;
  },
};
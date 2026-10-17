import api from './Api';
import type { ParqueRequest, ParqueResponse, TipoParque } from '../types/ParquesTypes';

export const parqueService = {
  // GET /api/parques (con filtros opcionales)
  listar: async (nombre?: string, tipoParque?: TipoParque, propietario?: string): Promise<ParqueResponse[]> => {
    const params = new URLSearchParams();
    if (nombre) params.append('nombre', nombre);
    if (tipoParque) params.append('tipoParque', tipoParque);
    if (propietario) params.append('propietario', propietario);

    const response = await api.get<ParqueResponse[]>('/parques', { params });
    return response.data;
  },

  // GET /api/parques/{id}
  buscarPorId: async (id: number): Promise<ParqueResponse> => {
    const response = await api.get<ParqueResponse>(`/parques/${id}`);
    return response.data;
  },

  // POST /api/parques
  registrar: async (request: ParqueRequest): Promise<ParqueResponse> => {
    const response = await api.post<ParqueResponse>('/parques', request);
    return response.data;
  },

  // PUT /api/parques/{id}
  actualizarPorId: async (id: number, request: ParqueRequest): Promise<ParqueResponse> => {
    const response = await api.put<ParqueResponse>(`/parques/${id}`, request);
    return response.data;
  },

  // DELETE /api/parques/{id}
  eliminarPorId: async (id: number): Promise<ParqueResponse> => {
    const response = await api.delete<ParqueResponse>(`/parques/${id}`);
    return response.data;
  },
};
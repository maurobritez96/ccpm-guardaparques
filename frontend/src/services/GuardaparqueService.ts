import api from './Api';
import type { GuardaparqueResponse, GuardaparqueRequest } from '../types/GuardaparquesTypes';

export const guardaparqueService = {
  // GET /api/guardaparques (con filtros opcionales)
  listar: async (apellido?: string, nombre?: string, departamento?: string, parqueId?: number): Promise<GuardaparqueResponse[]> => {
    const params = new URLSearchParams();
    if (apellido) params.append('apellido', apellido);
    if (nombre) params.append('nombre', nombre);
    if (departamento) params.append('departamento', departamento);
    if (parqueId) params.append('parqueId', parqueId.toString());

    const response = await api.get<GuardaparqueResponse[]>('/guardaparques', { params });
    return response.data;
  },

  // GET /api/guardaparques/{id}
  buscarPorId: async (id: number): Promise<GuardaparqueResponse> => {
    const response = await api.get<GuardaparqueResponse>(`/guardaparques/${id}`);
    return response.data;
  },

  // POST /api/guardaparques
  registrar: async (request: GuardaparqueRequest): Promise<GuardaparqueResponse> => {
    const response = await api.post<GuardaparqueResponse>('/guardaparques', request);
    return response.data;
  },

  // PUT /api/guardaparques/{id}
  actualizarPorId: async (id: number, request: GuardaparqueRequest): Promise<GuardaparqueResponse> => {
    const response = await api.put<GuardaparqueResponse>(`/guardaparques/${id}`, request);
    return response.data;
  },

  // DELETE /api/guardaparques/{id}
  eliminarPorId: async (id: number): Promise<GuardaparqueResponse> => {
    const response = await api.delete<GuardaparqueResponse>(`/guardaparques/${id}`);
    return response.data;
  },
};
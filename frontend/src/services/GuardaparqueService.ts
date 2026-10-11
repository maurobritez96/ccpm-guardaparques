import axios from 'axios';
import type { GuardaparqueResponse, GuardaparqueRequest } from '../types/GuardaparquesTypes';

const API_URL = 'http://localhost:8080/api/guardaparques';

export const guardaparqueService = {
  // GET /api/guardaparques (con filtros opcionales)
  listar: async (apellido?: string, nombre?: string, departamento?: string, parqueId?: number): Promise<GuardaparqueResponse[]> => {
    const params = new URLSearchParams();
    if (apellido) params.append('apellido', apellido);
    if (nombre) params.append('nombre', nombre);
    if (departamento) params.append('departamento', departamento);
    if (parqueId) params.append('parqueId', parqueId.toString());

    const response = await axios.get<GuardaparqueResponse[]>(API_URL, { params });
    return response.data;
  },

  // GET /api/guardaparques/{id}
  buscarPorId: async (id: number): Promise<GuardaparqueResponse> => {
    const response = await axios.get<GuardaparqueResponse>(`${API_URL}/${id}`);
    return response.data;
  },

  // POST /api/guardaparques
  registrar: async (request: GuardaparqueRequest): Promise<GuardaparqueResponse> => {
    const response = await axios.post<GuardaparqueResponse>(API_URL, request);
    return response.data;
  },

  // PUT /api/guardaparques/{id}
  actualizarPorId: async (id: number, request: GuardaparqueRequest): Promise<GuardaparqueResponse> => {
    const response = await axios.put<GuardaparqueResponse>(`${API_URL}/${id}`, request);
    return response.data;
  },

  // DELETE /api/guardaparques/{id}
  eliminarPorId: async (id: number): Promise<GuardaparqueResponse> => {
    const response = await axios.delete<GuardaparqueResponse>(`${API_URL}/${id}`);
    return response.data;
  },
};
import axios from 'axios';
import type { ParqueRequest, ParqueResponse, TipoParque } from '../types/ParquesTypes';

const API_URL = 'http://localhost:8080/api/parques';

export const parqueService = {
  // GET /api/parques (con filtros opcionales)
  listar: async (nombre?: string, tipoParque?: TipoParque, propietario?: string): Promise<ParqueResponse[]> => {
    const params = new URLSearchParams();
    if (nombre) params.append('nombre', nombre);
    if (tipoParque) params.append('tipoParque', tipoParque);
    if (propietario) params.append('propietario', propietario);

    const response = await axios.get<ParqueResponse[]>(API_URL, { params });
    return response.data;
  },

  // GET /api/parques/{id}
  buscarPorId: async (id: number): Promise<ParqueResponse> => {
    const response = await axios.get<ParqueResponse>(`${API_URL}/${id}`);
    return response.data;
  },

  // POST /api/parques
  registrar: async (request: ParqueRequest): Promise<ParqueResponse> => {
    const response = await axios.post<ParqueResponse>(API_URL, request);
    return response.data;
  },

  // PUT /api/parques/{id}
  actualizarPorId: async (id: number, request: ParqueRequest): Promise<ParqueResponse> => {
    const response = await axios.put<ParqueResponse>(`${API_URL}/${id}`, request);
    return response.data;
  },

  // DELETE /api/parques/{id}
  eliminarPorId: async (id: number): Promise<ParqueResponse> => {
    const response = await axios.delete<ParqueResponse>(`${API_URL}/${id}`);
    return response.data;
  },
};
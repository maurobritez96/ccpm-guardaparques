import api from './Api';
import type { GuardaparqueResponse, GuardaparqueRequest } from '../types/GuardaparquesTypes';

// Función auxiliar para armar el FormData común para registrar y actualizar
const crearFormData = (request: GuardaparqueRequest, foto?: File | null): FormData => {
  const formData = new FormData();
  
  // Limpiamos la propiedad 'foto' del objeto antes de convertirlo a JSON limpio
  const { foto: _, ...requestData } = request;

  formData.append(
    'guardaparque',
    new Blob([JSON.stringify(requestData)], { type: 'application/json' })
  );

  if (foto) {
    formData.append('foto', foto);
  }

  return formData;
};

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
  registrar: async (request: GuardaparqueRequest, foto?: File | null): Promise<GuardaparqueResponse> => {
    const formData = crearFormData(request, foto);
    const response = await api.post<GuardaparqueResponse>('/guardaparques', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // PUT /api/guardaparques/{id}
  actualizarPorId: async (id: number, request: GuardaparqueRequest, foto?: File | null): Promise<GuardaparqueResponse> => {
    const formData = crearFormData(request, foto);
    const response = await api.put<GuardaparqueResponse>(`/guardaparques/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // DELETE /api/guardaparques/{id}
  eliminarPorId: async (id: number): Promise<GuardaparqueResponse> => {
    const response = await api.delete<GuardaparqueResponse>(`/guardaparques/${id}`);
    return response.data;
  },
};
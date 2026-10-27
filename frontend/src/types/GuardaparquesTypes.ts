import type { ParqueResponse } from './ParquesTypes';

export interface GuardaparqueResponse {
  id: number;
  apellido: string;
  nombre: string;
  dni: string;
  titulo: string;
  sexo: string;
  telefono: string;
  email: string;
  fechaNacimiento: string;
  departamento: string;
  municipio: string;
  domicilio: string;
  fotoUrl?: string;
  parque: ParqueResponse;
}

export interface GuardaparqueRequest {
  apellido: string;
  nombre: string;
  dni: string;
  titulo: string;
  sexo: string;
  telefono: string;
  email: string;
  fechaNacimiento: string;
  departamento: string;
  municipio: string;
  domicilio: string;
  parqueId: number;
  foto?: File | null;
}
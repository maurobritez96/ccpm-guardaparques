export interface ParqueResponse {
  id: number;
  tipoParque: TipoParque;
  nombre: string;
  fechaInauguracion: string;
  domicilio: string;
  latitud: number;
  longitud: number;
  cantidadEspecies: number;
  propietario: string;
}

export interface ParqueRequest {
  tipoParque: TipoParque;
  nombre: string;
  fechaInauguracion: string;
  domicilio: string;
  latitud: number;
  longitud: number;
  cantidadEspecies: number;
  propietario: string;
}

export type TipoParque = 'NACIONAL' | 'PROVINCIAL' | 'PRIVADO';
export interface ConteoItemResponse {
  etiqueta: string;
  cantidad: number;
}

export interface UbicacionConteoResponse {
  departamento: string;
  municipio: string;
  cantidad: number;
}

export interface EstadisticasGeneralesResponse {
  totalGuardaparques: number;
  totalParques: number;
  promedioGuardaparquesPorParque: number;
  guardaparquesPorSexo: ConteoItemResponse[];
  guardaparquesPorParque: ConteoItemResponse[];
  parquesPorTipo: ConteoItemResponse[];
  guardaparquesPorUbicacion: UbicacionConteoResponse[];
}
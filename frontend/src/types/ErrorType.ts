export interface BackendErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  mensaje: string;
  errores?: Record<string, string>;
}
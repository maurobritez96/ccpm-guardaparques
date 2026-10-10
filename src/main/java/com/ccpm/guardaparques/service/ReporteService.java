package com.ccpm.guardaparques.service;

import com.ccpm.guardaparques.dto.response.stats.ConteoItemResponse;
import com.ccpm.guardaparques.dto.response.stats.EstadisticasGeneralesResponse;
import com.ccpm.guardaparques.dto.response.stats.UbicacionConteoResponse;

import java.util.List;

public interface ReporteService {
    EstadisticasGeneralesResponse obtenerEstadisticasGenerales();
    List<ConteoItemResponse> obtenerDistribucionPorSexo();
    List<ConteoItemResponse> obtenerCantidadPorParque();
    List<ConteoItemResponse> obtenerParquesPorTipo();
    List<UbicacionConteoResponse> obtenerCantidadPorUbicacion();
}

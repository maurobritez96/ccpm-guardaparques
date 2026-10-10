package com.ccpm.guardaparques.dto.response.stats;

import java.util.List;

public record EstadisticasGeneralesResponse(
        // Indicadores
        Long totalGuardaparques,
        Long totalParques,
        Double promedioGuardaparquesPorParque,

        // Datos para Gráficos
        List<ConteoItemResponse> guardaparquesPorSexo,
        List<ConteoItemResponse> guardaparquesPorParque,
        List<ConteoItemResponse> parquesPorTipo,

        // Reportes Agrupados
        List<UbicacionConteoResponse> guardaparquesPorUbicacion
) {}
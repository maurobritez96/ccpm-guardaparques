package com.ccpm.guardaparques.dto.response.stats;

import io.swagger.v3.oas.annotations.media.Schema;

public record UbicacionConteoResponse(
        @Schema(description = "Nombre del departamento", example = "Iguazú")
        String departamento,

        @Schema(description = "Nombre del municipio", example = "Puerto Iguazú")
        String municipio,

        @Schema(description = "Cantidad de guardaparques", example = "2")
        Long cantidad
) {}
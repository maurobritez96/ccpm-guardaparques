package com.ccpm.guardaparques.dto.response.stats;

import io.swagger.v3.oas.annotations.media.Schema;

public record ConteoItemResponse(
        @Schema(description = "Etiqueta o categoría", example = "MASCULINO")
        String etiqueta,

        @Schema(description = "Cantidad total contada", example = "3")
        Long cantidad
) {}
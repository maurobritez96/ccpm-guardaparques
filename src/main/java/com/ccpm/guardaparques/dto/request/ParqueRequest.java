package com.ccpm.guardaparques.dto.request;

import com.ccpm.guardaparques.model.TipoParque;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record ParqueRequest(

        @Schema(description = "Tipo o categoría del parque", example = "NACIONAL")
        @NotNull(message = "El tipo de parque es obligatorio")
        TipoParque tipoParque,

        @Schema(description = "Nombre oficial del parque", example = "Parque Nacional Iguazú")
        @NotBlank(message = "El nombre del parque es obligatorio")
        @Size(min = 3, max = 150, message = "El nombre debe tener entre 3 y 150 caracteres")
        String nombre,

        @Schema(description = "Fecha de inauguración o creación (AAAA-MM-DD)", example = "1934-10-09")
        @PastOrPresent(message = "La fecha de inauguración no puede ser una fecha futura")
        LocalDate fechaInauguracion,

        @Schema(description = "Ubicación o dirección de la administración del parque", example = "Ruta 12 Km 5, Puerto Iguazú")
        @NotBlank(message = "El domicilio es obligatorio")
        String domicilio,

        @Schema(description = "Coordenada de latitud en grados decimales", example = "-25.6953")
        @Min(value = -90, message = "La latitud debe ser mayor o igual a -90")
        @Max(value = 90, message = "La latitud debe ser menor o igual a 90")
        Double latitud,

        @Schema(description = "Coordenada de longitud en grados decimales", example = "-54.4367")
        @Min(value = -180, message = "La longitud debe ser mayor o igual a -180")
        @Max(value = 180, message = "La longitud debe ser menor o igual a 180")
        Double longitud,

        @Schema(description = "Estimación o total de especies registradas", example = "2500")
        @PositiveOrZero(message = "La cantidad de especies debe ser un número positivo o cero")
        Integer cantidadEspecies,

        @Schema(description = "Entidad u organismo propietario del parque", example = "Estado Nacional - APN")
        @NotBlank(message = "El propietario es obligatorio")
        String propietario
) {}
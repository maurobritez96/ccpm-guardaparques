package com.ccpm.guardaparques.dto.request;

import com.ccpm.guardaparques.model.TipoParque;
import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record ParqueRequest(

        @NotNull(message = "El tipo de parque es obligatorio")
        TipoParque tipoParque,

        @NotBlank(message = "El nombre del parque es obligatorio")
        @Size(min = 3, max = 150, message = "El nombre debe tener entre 3 y 150 caracteres")
        String nombre,

        @PastOrPresent(message = "La fecha de inauguración no puede ser una fecha futura")
        LocalDate fechaInauguracion,

        @NotBlank(message = "El domicilio es obligatorio")
        String domicilio,

        @Min(value = -90, message = "La latitud debe ser mayor o igual a -90")
        @Max(value = 90, message = "La latitud debe ser menor o igual a 90")
        Double latitud,

        @Min(value = -180, message = "La longitud debe ser mayor o igual a -180")
        @Max(value = 180, message = "La longitud debe ser menor o igual a 180")
        Double longitud,

        @PositiveOrZero(message = "La cantidad de especies debe ser un número positivo o cero")
        Integer cantidadEspecies,

        @NotBlank(message = "El propietario es obligatorio")
        String propietario
) {}
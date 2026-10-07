package com.ccpm.guardaparques.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record GuardaparqueRequest(

        @Schema(description = "Apellido del guardaparque", example = "García")
        @NotBlank(message = "El apellido es obligatorio")
        String apellido,

        @Schema(description = "Nombre del guardaparque", example = "Juan")
        @NotBlank(message = "El nombre es obligatorio")
        String nombre,

        @Schema(description = "DNI sin puntos", example = "35123456")
        @NotBlank(message = "El DNI es obligatorio")
        @Pattern(regexp = "^\\d{7,8}$", message = "El DNI debe tener entre 7 y 8 dígitos numéricos sin puntos")
        String dni,

        @Schema(description = "Título o grado académico", example = "Tecnico Superior en Guardaparques")
        String titulo,

        @Schema(description = "Sexo del guardaparque", example = "MASCULINO")
        @Pattern(regexp = "^(?i)(MASCULINO|FEMENINO|OTRO)$", message = "El sexo debe ser MASCULINO, FEMENINO u OTRO")
        String sexo,

        @Schema(description = "Teléfono de contacto", example = "+5493764123456")
        @Pattern(regexp = "^\\+?[0-9]{7,15}$", message = "El teléfono debe ser un número válido")
        String telefono,

        @Schema(description = "Correo electrónico institucional o personal", example = "juan.garcia@gmail.com")
        @Email(message = "El formato del email es inválido")
        @NotBlank(message = "El email es obligatorio")
        String email,

        @Schema(description = "Fecha de nacimiento (AAAA-MM-DD)", example = "1990-05-15")
        @NotNull(message = "La fecha de nacimiento es obligatoria")
        @Past(message = "La fecha de nacimiento debe ser una fecha pasada")
        LocalDate fechaNacimiento,

        @Schema(description = "Departamento administrativo", example = "Iguazú")
        @NotBlank(message = "El departamento es obligatorio")
        String departamento,

        @Schema(description = "Municipio correspondiente", example = "Puerto Iguazú")
        @NotBlank(message = "El municipio es obligatorio")
        String municipio,

        @Schema(description = "Domicilio particular", example = "Av. Brasil 123")
        String domicilio,

        @Schema(description = "ID del parque asignado", example = "1")
        @NotNull(message = "El ID del parque es obligatorio")
        @Positive(message = "El ID del parque debe ser un número positivo")
        Long parqueId
) {}
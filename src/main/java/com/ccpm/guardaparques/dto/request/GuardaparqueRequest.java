package com.ccpm.guardaparques.dto.request;

import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record GuardaparqueRequest(

        @NotBlank(message = "El apellido es obligatorio")
        @Size(min = 2, max = 100, message = "El apellido debe tener entre 2 y 100 caracteres")
        String apellido,

        @NotBlank(message = "El nombre es obligatorio")
        @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
        String nombre,

        @NotBlank(message = "El DNI es obligatorio")
        @Pattern(regexp = "^\\d{7,8}$", message = "El DNI debe tener entre 7 y 8 dígitos numéricos sin puntos")
        String dni,

        String titulo,

        @Pattern(regexp = "^(?i)(MASCULINO|FEMENINO|OTRO)$", message = "El sexo debe ser MASCULINO, FEMENINO u OTRO")
        String sexo,

        @Pattern(regexp = "^\\+?[0-9]{7,15}$", message = "El teléfono debe ser un número válido (ej. +5491122334455 o 3764123456)")
        String telefono,

        @Email(message = "El formato del email es inválido")
        @NotBlank(message = "El email es obligatorio")
        String email,

        @NotNull(message = "La fecha de nacimiento es obligatoria")
        @Past(message = "La fecha de nacimiento debe ser una fecha pasada")
        LocalDate fechaNacimiento,

        @NotBlank(message = "El departamento es obligatorio")
        String departamento,

        @NotBlank(message = "El municipio es obligatorio")
        String municipio,

        String domicilio,

        @NotNull(message = "El ID del parque es obligatorio")
        @Positive(message = "El ID del parque debe ser un número positivo")
        Long parqueId
) {}
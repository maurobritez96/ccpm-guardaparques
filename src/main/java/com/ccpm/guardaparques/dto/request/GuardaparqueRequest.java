package com.ccpm.guardaparques.dto.request;

import com.ccpm.guardaparques.dto.response.ParqueResponse;

import java.time.LocalDate;

public record GuardaparqueRequest(
        String apellido,
        String nombre,
        String dni,
        String titulo,
        String sexo,
        String telefono,
        String email,
        LocalDate fechaNacimiento,
        String departamento,
        String municipio,
        String domicilio,
        Long parqueId
) {}

package com.ccpm.guardaparques.dto.response;

import java.time.LocalDate;

public record GuardaparqueResponse(
        Long id,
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
        String fotoUrl,
        ParqueResponse parque
) {}

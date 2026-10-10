package com.ccpm.guardaparques.dto.response;

import com.ccpm.guardaparques.model.TipoParque;

import java.time.LocalDate;

public record ParqueResponse(
        Long id,
        TipoParque tipoParque,
        String nombre,
        LocalDate fechaInauguracion,
        String domicilio,
        Double latitud,
        Double longitud,
        Integer cantidadEspecies,
        String propietario
) {}

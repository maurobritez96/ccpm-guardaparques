package com.ccpm.guardaparques.dto.request;

import com.ccpm.guardaparques.model.TipoParque;

import java.time.LocalDate;

public record ParqueRequest(
        TipoParque tipoParque,
        String nombre,
        LocalDate fechaInauguracion,
        String domicilio,
        Double latitud,
        Double longitud,
        Integer cantidadEspecies,
        String propietario
) {}

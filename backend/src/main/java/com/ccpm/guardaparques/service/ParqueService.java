package com.ccpm.guardaparques.service;

import com.ccpm.guardaparques.dto.request.ParqueRequest;
import com.ccpm.guardaparques.dto.response.ParqueResponse;
import com.ccpm.guardaparques.model.TipoParque;

import java.util.List;

public interface ParqueService {
    List<ParqueResponse> listar(String nombre, TipoParque tipoParque, String propietario);
    ParqueResponse buscarPorId(Long id);
    ParqueResponse registrar(ParqueRequest parqueRequest);
    ParqueResponse actualizarPorId(Long id, ParqueRequest parqueRequest);
    ParqueResponse eliminarPorId(Long id);
}

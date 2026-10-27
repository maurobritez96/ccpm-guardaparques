package com.ccpm.guardaparques.service;

import com.ccpm.guardaparques.dto.request.GuardaparqueRequest;
import com.ccpm.guardaparques.dto.response.GuardaparqueResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface GuardaparqueService {
    List<GuardaparqueResponse> listar(String apellido, String nombre, String departamento, Long parqueId);
    GuardaparqueResponse buscarPorId(Long id);
    GuardaparqueResponse registrar(GuardaparqueRequest guardaparqueRequest, MultipartFile foto);
    GuardaparqueResponse actualizarPorId(Long id, GuardaparqueRequest guardaparqueRequest, MultipartFile foto);
    GuardaparqueResponse eliminarPorId(Long id);
}
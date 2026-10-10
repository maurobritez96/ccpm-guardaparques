package com.ccpm.guardaparques.service.impl;

import com.ccpm.guardaparques.dto.response.stats.*;
import com.ccpm.guardaparques.repository.GuardaparqueRepository;
import com.ccpm.guardaparques.repository.ParqueRepository;
import com.ccpm.guardaparques.service.ReporteService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ReporteServiceImpl implements ReporteService {

    private final GuardaparqueRepository guardaparqueRepository;
    private final ParqueRepository parqueRepository;

    public ReporteServiceImpl(GuardaparqueRepository guardaparqueRepository, ParqueRepository parqueRepository) {
        this.guardaparqueRepository = guardaparqueRepository;
        this.parqueRepository = parqueRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public EstadisticasGeneralesResponse obtenerEstadisticasGenerales() {
        Long totalGuardaparques = guardaparqueRepository.count();
        Long totalParques = parqueRepository.count();

        Double promedio = (totalParques > 0) ? (double) totalGuardaparques / totalParques : 0.0;

        promedio = Math.round(promedio * 100.0) / 100.0;

        List<ConteoItemResponse> porSexo = obtenerDistribucionPorSexo();
        List<ConteoItemResponse> porParque = obtenerCantidadPorParque();
        List<ConteoItemResponse> parquesPorTipo = obtenerParquesPorTipo();
        List<UbicacionConteoResponse> porUbicacion = obtenerCantidadPorUbicacion();

        return new EstadisticasGeneralesResponse(
                totalGuardaparques,
                totalParques,
                promedio,
                porSexo,
                porParque,
                parquesPorTipo,
                porUbicacion
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<ConteoItemResponse> obtenerDistribucionPorSexo() {
        return guardaparqueRepository.contarPorSexo();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ConteoItemResponse> obtenerCantidadPorParque() {
        return guardaparqueRepository.contarPorParque();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ConteoItemResponse> obtenerParquesPorTipo() {
        return parqueRepository.contarPorTipo();
    }

    @Override
    @Transactional(readOnly = true)
    public List<UbicacionConteoResponse> obtenerCantidadPorUbicacion() {
        return guardaparqueRepository.contarPorUbicacion();
    }
}
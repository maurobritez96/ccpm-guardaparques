package com.ccpm.guardaparques.service.impl;

import com.ccpm.guardaparques.dto.request.ParqueRequest;
import com.ccpm.guardaparques.dto.response.ParqueResponse;
import com.ccpm.guardaparques.mapper.ParqueMapper;
import com.ccpm.guardaparques.model.Parque;
import com.ccpm.guardaparques.model.TipoParque;
import com.ccpm.guardaparques.repository.GuardaparqueRepository;
import com.ccpm.guardaparques.repository.ParqueRepository;
import com.ccpm.guardaparques.service.ParqueService;
import com.ccpm.guardaparques.specification.ParqueSpecification;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ParqueServiceImpl implements ParqueService {

    private final ParqueRepository parqueRepository;
    private final GuardaparqueRepository guardaparqueRepository;
    private final ParqueMapper parqueMapper;

    public ParqueServiceImpl(ParqueRepository parqueRepository,
                             GuardaparqueRepository guardaparqueRepository,
                             ParqueMapper parqueMapper) {
        this.parqueRepository = parqueRepository;
        this.guardaparqueRepository = guardaparqueRepository;
        this.parqueMapper = parqueMapper;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ParqueResponse> listar(String nombre, TipoParque tipoParque, String propietario) {
        Specification<Parque> spec = ParqueSpecification.conFiltros(nombre, tipoParque, propietario);
        List<Parque> lista = parqueRepository.findAll(spec);
        return parqueMapper.toDTOList(lista);
    }

    @Override
    @Transactional(readOnly = true)
    public ParqueResponse buscarPorId(Long id) {
        Parque parque = parqueRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Parque no encontrado con ID: " + id));

        return parqueMapper.toDTO(parque);
    }

    @Override
    @Transactional
    public ParqueResponse registrar(ParqueRequest parqueRequest) {
        Parque parque = parqueMapper.toEntity(parqueRequest);
        Parque parqueGuardado = parqueRepository.save(parque);
        return parqueMapper.toDTO(parqueGuardado);
    }

    @Override
    @Transactional
    public ParqueResponse actualizarPorId(Long id, ParqueRequest parqueRequest) {
        Parque parqueExistente = parqueRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Parque no encontrado con ID: " + id));

        parqueMapper.updateEntityFromDTO(parqueRequest, parqueExistente);
        Parque parqueActualizado = parqueRepository.save(parqueExistente);

        return parqueMapper.toDTO(parqueActualizado);
    }

    @Override
    @Transactional
    public ParqueResponse eliminarPorId(Long id) {
        Parque parque = parqueRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Parque no encontrado con ID: " + id));

        // 2. Validar si hay guardaparques asociados a este parque
        boolean tieneGuardaparques = guardaparqueRepository.existsByParqueId(id);
        if (tieneGuardaparques) {
            throw new IllegalStateException("No se puede eliminar el parque porque tiene guardaparques asignados.");
            // O puedes lanzar tu propia excepción personalizada si prefieres
        }

        ParqueResponse response = parqueMapper.toDTO(parque);
        parqueRepository.delete(parque);
        return response;
    }
}
package com.ccpm.guardaparques.service.impl;

import com.ccpm.guardaparques.dto.request.GuardaparqueRequest;
import com.ccpm.guardaparques.dto.response.GuardaparqueResponse;
import com.ccpm.guardaparques.mapper.GuardaparqueMapper;
import com.ccpm.guardaparques.model.Guardaparque;
import com.ccpm.guardaparques.model.Parque;
import com.ccpm.guardaparques.repository.GuardaparqueRepository;
import com.ccpm.guardaparques.repository.ParqueRepository;
import com.ccpm.guardaparques.service.FileStorageService;
import com.ccpm.guardaparques.service.GuardaparqueService;
import com.ccpm.guardaparques.specification.GuardaparqueSpecification;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
public class GuardaparqueServiceImpl implements GuardaparqueService {

    private final GuardaparqueRepository guardaparqueRepository;
    private final ParqueRepository parqueRepository;
    private final FileStorageService fileStorageService;
    private final GuardaparqueMapper mapper;

    public GuardaparqueServiceImpl(GuardaparqueRepository guardaparqueRepository,
                                   ParqueRepository parqueRepository, FileStorageService fileStorageService,
                                   GuardaparqueMapper mapper) {
        this.guardaparqueRepository = guardaparqueRepository;
        this.parqueRepository = parqueRepository;
        this.fileStorageService = fileStorageService;
        this.mapper = mapper;
    }

    @Override
    @Transactional(readOnly = true)
    public List<GuardaparqueResponse> listar(String apellido, String nombre, String departamento, Long parqueId) {
        Specification<Guardaparque> spec = GuardaparqueSpecification.conFiltros(apellido, nombre, departamento, parqueId);
        List<Guardaparque> lista = guardaparqueRepository.findAll(spec);
        return mapper.toDTOList(lista);
    }

    @Override
    @Transactional(readOnly = true)
    public GuardaparqueResponse buscarPorId(Long id) {
        Guardaparque guardaparque = guardaparqueRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Guardaparque no encontrado con ID: " + id));

        return mapper.toDTO(guardaparque);
    }

    @Override
    @Transactional
    public GuardaparqueResponse registrar(GuardaparqueRequest guardaparqueRequest, MultipartFile foto) {
        Guardaparque guardaparque = mapper.toEntity(guardaparqueRequest);

        if (guardaparqueRequest.parqueId() != null) {
            Parque parque = parqueRepository.findById(guardaparqueRequest.parqueId())
                    .orElseThrow(() -> new EntityNotFoundException("Parque no encontrado con ID: " + guardaparqueRequest.parqueId()));
            guardaparque.setParque(parque);
        }

        if (foto != null && !foto.isEmpty()) {
            String nombreArchivo = fileStorageService.guardarArchivo(foto);
            guardaparque.setFotoUrl(nombreArchivo);
        }

        Guardaparque guardaparqueGuardado = guardaparqueRepository.save(guardaparque);
        return mapper.toDTO(guardaparqueGuardado);
    }

    @Override
    @Transactional
    public GuardaparqueResponse actualizarPorId(Long id, GuardaparqueRequest guardaparqueRequest, MultipartFile foto) {
        Guardaparque guardaparqueExistente = guardaparqueRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Guardaparque no encontrado con ID: " + id));

        mapper.updateEntityFromDTO(guardaparqueRequest, guardaparqueExistente);

        if (guardaparqueRequest.parqueId() != null) {
            Parque parque = parqueRepository.findById(guardaparqueRequest.parqueId())
                    .orElseThrow(() -> new EntityNotFoundException("Parque no encontrado con ID: " + guardaparqueRequest.parqueId()));
            guardaparqueExistente.setParque(parque);
        } else {
            guardaparqueExistente.setParque(null);
        }

        if (foto != null && !foto.isEmpty()) {
            String nombreArchivo = fileStorageService.guardarArchivo(foto);
            guardaparqueExistente.setFotoUrl(nombreArchivo);
        }

        Guardaparque guardaparqueActualizado = guardaparqueRepository.save(guardaparqueExistente);
        return mapper.toDTO(guardaparqueActualizado);
    }

    @Override
    @Transactional
    public GuardaparqueResponse eliminarPorId(Long id) {
        Guardaparque guardaparque = guardaparqueRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Guardaparque no encontrado con ID: " + id));

        GuardaparqueResponse response = mapper.toDTO(guardaparque);
        guardaparqueRepository.delete(guardaparque);
        return response;
    }
}
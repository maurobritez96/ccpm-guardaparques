package com.ccpm.guardaparques.mapper;

import com.ccpm.guardaparques.dto.request.GuardaparqueRequest;
import com.ccpm.guardaparques.dto.response.GuardaparqueResponse;
import com.ccpm.guardaparques.model.Guardaparque;
import org.mapstruct.*;

import java.util.List;

@Mapper(componentModel = "spring", uses = {ParqueMapper.class})
public interface GuardaparqueMapper {

    GuardaparqueResponse toDTO(Guardaparque guardaparque);

    List<GuardaparqueResponse> toDTOList(List<Guardaparque> guardaparques);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "parque", ignore = true) // El parque se asigna manualmente en el servicio
    Guardaparque toEntity(GuardaparqueRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "parque", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntityFromDTO(GuardaparqueRequest request, @MappingTarget Guardaparque entity);
}
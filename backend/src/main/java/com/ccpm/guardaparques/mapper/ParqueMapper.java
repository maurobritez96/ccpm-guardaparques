package com.ccpm.guardaparques.mapper;

import com.ccpm.guardaparques.dto.request.ParqueRequest;
import com.ccpm.guardaparques.dto.response.ParqueResponse;
import com.ccpm.guardaparques.model.Parque;
import org.mapstruct.*;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ParqueMapper {

    ParqueResponse toDTO(Parque parque);

    List<ParqueResponse> toDTOList(List<Parque> parques);

    @Mapping(target = "id", ignore = true)
    Parque toEntity(ParqueRequest request);

    @Mapping(target = "id", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntityFromDTO(ParqueRequest request, @MappingTarget Parque entity);
}
package com.ccpm.guardaparques.repository;

import com.ccpm.guardaparques.dto.response.stats.ConteoItemResponse;
import com.ccpm.guardaparques.dto.response.stats.UbicacionConteoResponse;
import com.ccpm.guardaparques.model.Guardaparque;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface GuardaparqueRepository extends JpaRepository<Guardaparque, Long>, JpaSpecificationExecutor<Guardaparque> {
    // Distribución por Sexo
    @Query("""
        SELECT new com.ccpm.guardaparques.dto.response.stats.ConteoItemResponse(g.sexo, COUNT(g)) 
        FROM Guardaparque g 
        GROUP BY g.sexo
    """)
    List<ConteoItemResponse> contarPorSexo();

    // Cantidad por Parque
    @Query("""
        SELECT new com.ccpm.guardaparques.dto.response.stats.ConteoItemResponse(p.nombre, COUNT(g)) 
        FROM Guardaparque g 
        JOIN g.parque p 
        GROUP BY p.nombre
    """)
    List<ConteoItemResponse> contarPorParque();

    // Cantidad por Departamento y Municipio
    @Query("""
        SELECT new com.ccpm.guardaparques.dto.response.stats.UbicacionConteoResponse(g.departamento, g.municipio, COUNT(g)) 
        FROM Guardaparque g 
        GROUP BY g.departamento, g.municipio
        ORDER BY g.departamento ASC, g.municipio ASC
    """)
    List<UbicacionConteoResponse> contarPorUbicacion();


    boolean existsByParqueId(Long parqueId);
}

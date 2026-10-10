package com.ccpm.guardaparques.repository;

import com.ccpm.guardaparques.dto.response.stats.ConteoItemResponse;
import com.ccpm.guardaparques.model.Parque;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ParqueRepository extends JpaRepository<Parque, Long>, JpaSpecificationExecutor<Parque> {
    // Cantidad de Parques por Tipo (Nacional, Provincial, Municipal, etc.)
    @Query("""
        SELECT new com.ccpm.guardaparques.dto.response.stats.ConteoItemResponse(CAST(p.tipoParque AS string), COUNT(p)) 
        FROM Parque p 
        GROUP BY p.tipoParque
    """)
    List<ConteoItemResponse> contarPorTipo();
}

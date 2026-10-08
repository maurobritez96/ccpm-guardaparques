package com.ccpm.guardaparques.repository;

import com.ccpm.guardaparques.model.Parque;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ParqueRepository extends JpaRepository<Parque, Long>, JpaSpecificationExecutor<Parque> {
}

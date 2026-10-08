package com.ccpm.guardaparques.repository;

import com.ccpm.guardaparques.model.Guardaparque;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface GuardaparqueRepository extends JpaRepository<Guardaparque, Long>, JpaSpecificationExecutor<Guardaparque> {
}

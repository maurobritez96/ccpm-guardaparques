package com.ccpm.guardaparques.repository;

import com.ccpm.guardaparques.model.Parque;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ParqueRepository extends JpaRepository<Parque, Long> {
}

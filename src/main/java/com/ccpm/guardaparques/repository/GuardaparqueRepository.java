package com.ccpm.guardaparques.repository;

import com.ccpm.guardaparques.model.Guardaparque;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GuardaparqueRepository extends JpaRepository<Guardaparque, Long> {
}

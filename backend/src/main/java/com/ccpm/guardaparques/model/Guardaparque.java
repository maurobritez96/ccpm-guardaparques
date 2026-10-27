package com.ccpm.guardaparques.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "guardaparques")
public class Guardaparque {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String apellido;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(unique = true, nullable = false, length = 20)
    private String dni;

    private String titulo;

    @Column(length = 20)
    private String sexo;

    private String telefono;

    @Column(unique = true)
    private String email;

    @Column(name = "fecha_nacimiento")
    private LocalDate fechaNacimiento;

    private String departamento;

    private String municipio;

    private String domicilio;

    @Column(name = "foto_url")
    private String fotoUrl;

    // Relación Muchos Guardaparques asignados a Un Parque
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parque_id")
    private Parque parque;
}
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
@Table(name = "parques")
public class Parque {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_parque", nullable = false)
    private TipoParque tipoParque;

    @Column(nullable = false, length = 150)
    private String nombre;

    @Column(name = "fecha_inauguracion")
    private LocalDate fechaInauguracion;

    private String domicilio;

    private Double latitud;

    private Double longitud;

    @Column(name = "cantidad_especies")
    private Integer cantidadEspecies;

    private String propietario;
}
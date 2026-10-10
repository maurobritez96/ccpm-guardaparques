package com.ccpm.guardaparques.controller;

import com.ccpm.guardaparques.dto.response.stats.*;
import com.ccpm.guardaparques.service.ReporteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reportes")
@Tag(name = "Reportes y Estadísticas", description = "Endpoints para el Dashboard y generación de indicadores y gráficos")
public class ReporteController {

    private final ReporteService reporteService;

    public ReporteController(ReporteService reporteService) {
        this.reporteService = reporteService;
    }

    @Operation(summary = "Obtener el consolidado general de métricas, indicadores y gráficos")
    @GetMapping("/dashboard")
    public ResponseEntity<EstadisticasGeneralesResponse> obtenerDashboard() {
        return ResponseEntity.ok(reporteService.obtenerEstadisticasGenerales());
    }

    @Operation(summary = "Obtener la distribución de guardaparques por sexo (Gráfico Pie/Donut)")
    @GetMapping("/guardaparques-por-sexo")
    public ResponseEntity<List<ConteoItemResponse>> obtenerDistribucionPorSexo() {
        return ResponseEntity.ok(reporteService.obtenerDistribucionPorSexo());
    }

    @Operation(summary = "Obtener cantidad de guardaparques por parque (Gráfico de Barras)")
    @GetMapping("/guardaparques-por-parque")
    public ResponseEntity<List<ConteoItemResponse>> obtenerCantidadPorParque() {
        return ResponseEntity.ok(reporteService.obtenerCantidadPorParque());
    }

    @Operation(summary = "Obtener distribución de parques por tipo")
    @GetMapping("/parques-por-tipo")
    public ResponseEntity<List<ConteoItemResponse>> obtenerParquesPorTipo() {
        return ResponseEntity.ok(reporteService.obtenerParquesPorTipo());
    }

    @Operation(summary = "Obtener reporte de guardaparques agrupados por departamento y municipio")
    @GetMapping("/guardaparques-por-ubicacion")
    public ResponseEntity<List<UbicacionConteoResponse>> obtenerCantidadPorUbicacion() {
        return ResponseEntity.ok(reporteService.obtenerCantidadPorUbicacion());
    }
}
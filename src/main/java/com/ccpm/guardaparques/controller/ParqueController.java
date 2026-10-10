package com.ccpm.guardaparques.controller;

import com.ccpm.guardaparques.dto.request.ParqueRequest;
import com.ccpm.guardaparques.dto.response.ParqueResponse;
import com.ccpm.guardaparques.model.TipoParque;
import com.ccpm.guardaparques.service.ParqueService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/parques")
@Tag(name = "Parques", description = "Endpoints para la gestión de parques")
public class ParqueController {

    private final ParqueService parqueService;

    public ParqueController(ParqueService parqueService) {
        this.parqueService = parqueService;
    }

    @Operation(summary = "Obtener todos los parques con filtros opcionales")
    @ApiResponse(responseCode = "200", description = "Lista filtrada recuperada exitosamente")
    @GetMapping
    public ResponseEntity<List<ParqueResponse>> listar(
            @RequestParam(required = false) String nombre,
            @RequestParam(required = false) TipoParque tipoParque,
            @RequestParam(required = false) String propietario) {

        List<ParqueResponse> parques = parqueService.listar(nombre, tipoParque, propietario);
        return ResponseEntity.ok(parques);
    }

    @Operation(summary = "Obtener un parque por su ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Parque encontrado"),
            @ApiResponse(responseCode = "404", description = "Parque no encontrado")
    })
    @GetMapping("/{id}")
    public ResponseEntity<ParqueResponse> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(parqueService.buscarPorId(id));
    }

    @Operation(summary = "Registrar un nuevo parque")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Parque creado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos")
    })
    @PostMapping
    public ResponseEntity<ParqueResponse> registrar(@Valid @RequestBody ParqueRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(parqueService.registrar(request));
    }

    @Operation(summary = "Actualizar un parque existente por su ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Parque actualizado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos"),
            @ApiResponse(responseCode = "404", description = "Parque no encontrado")
    })
    @PutMapping("/{id}")
    public ResponseEntity<ParqueResponse> actualizarPorId(@PathVariable Long id,
                                                          @Valid @RequestBody ParqueRequest request) {
        return ResponseEntity.ok(parqueService.actualizarPorId(id, request));
    }

    @Operation(summary = "Eliminar un parque por su ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Parque eliminado exitosamente"),
            @ApiResponse(responseCode = "404", description = "Parque no encontrado")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<ParqueResponse> eliminarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(parqueService.eliminarPorId(id));
    }
}
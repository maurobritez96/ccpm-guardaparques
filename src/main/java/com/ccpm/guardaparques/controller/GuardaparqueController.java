package com.ccpm.guardaparques.controller;

import com.ccpm.guardaparques.dto.request.GuardaparqueRequest;
import com.ccpm.guardaparques.dto.response.GuardaparqueResponse;
import com.ccpm.guardaparques.service.GuardaparqueService;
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
@RequestMapping("/api/guardaparques")
@Tag(name = "Guardaparques", description = "Endpoints para la gestión de guardaparques")
public class GuardaparqueController {

    private final GuardaparqueService guardaparqueService;

    public GuardaparqueController(GuardaparqueService guardaparqueService) {
        this.guardaparqueService = guardaparqueService;
    }

    @Operation(summary = "Obtener todos los guardaparques con filtros opcionales (múltiples y combinados)")
    @ApiResponse(responseCode = "200", description = "Lista filtrada recuperada exitosamente")
    @GetMapping
    public ResponseEntity<List<GuardaparqueResponse>> listar(
            @RequestParam(required = false) String apellido,
            @RequestParam(required = false) String nombre,
            @RequestParam(required = false) String departamento,
            @RequestParam(required = false) Long parqueId) {

        List<GuardaparqueResponse> guardaparques = guardaparqueService.listar(apellido, nombre, departamento, parqueId);
        return ResponseEntity.ok(guardaparques);
    }

    @Operation(summary = "Obtener un guardaparque por su ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Guardaparque encontrado"),
            @ApiResponse(responseCode = "404", description = "Guardaparque no encontrado")
    })
    @GetMapping("/{id}")
    public ResponseEntity<GuardaparqueResponse> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(guardaparqueService.buscarPorId(id));
    }

    @Operation(summary = "Registrar un nuevo guardaparque")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Guardaparque creado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos"),
            @ApiResponse(responseCode = "404", description = "Parque asociado no encontrado")
    })
    @PostMapping
    public ResponseEntity<GuardaparqueResponse> registrar(@Valid @RequestBody GuardaparqueRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(guardaparqueService.registrar(request));
    }

    @Operation(summary = "Actualizar un guardaparque existente por su ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Guardaparque actualizado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos"),
            @ApiResponse(responseCode = "404", description = "Guardaparque o Parque no encontrado")
    })
    @PutMapping("/{id}")
    public ResponseEntity<GuardaparqueResponse> actualizarPorId(@PathVariable Long id,
                                                                @Valid @RequestBody GuardaparqueRequest request) {
        return ResponseEntity.ok(guardaparqueService.actualizarPorId(id, request));
    }

    @Operation(summary = "Eliminar un guardaparque por su ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Guardaparque eliminado exitosamente"),
            @ApiResponse(responseCode = "404", description = "Guardaparque no encontrado")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<GuardaparqueResponse> eliminarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(guardaparqueService.eliminarPorId(id));
    }
}
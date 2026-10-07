package com.ccpm.guardaparques.controller;

import com.ccpm.guardaparques.dto.request.GuardaparqueRequest;
import com.ccpm.guardaparques.dto.response.GuardaparqueResponse;
import com.ccpm.guardaparques.service.GuardaparqueService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/guardaparques")
public class GuardaparqueController {

    private final GuardaparqueService guardaparqueService;

    public GuardaparqueController(GuardaparqueService guardaparqueService) {
        this.guardaparqueService = guardaparqueService;
    }

    @GetMapping
    public ResponseEntity<List<GuardaparqueResponse>> listar() {
        List<GuardaparqueResponse> guardaparques = guardaparqueService.listar();
        return ResponseEntity.ok(guardaparques);
    }

    @GetMapping("/{id}")
    public ResponseEntity<GuardaparqueResponse> buscarPorId(@PathVariable Long id) {
        GuardaparqueResponse response = guardaparqueService.buscarPorId(id);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<GuardaparqueResponse> registrar(@Valid @RequestBody GuardaparqueRequest request) {
        GuardaparqueResponse response = guardaparqueService.registrar(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<GuardaparqueResponse> actualizarPorId(@PathVariable Long id,
                                                                @Valid @RequestBody GuardaparqueRequest request) {
        GuardaparqueResponse response = guardaparqueService.actualizarPorId(id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<GuardaparqueResponse> eliminarPorId(@PathVariable Long id) {
        GuardaparqueResponse response = guardaparqueService.eliminarPorId(id);
        return ResponseEntity.ok(response);
    }
}
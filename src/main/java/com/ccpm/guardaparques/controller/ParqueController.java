package com.ccpm.guardaparques.controller;

import com.ccpm.guardaparques.dto.request.ParqueRequest;
import com.ccpm.guardaparques.dto.response.ParqueResponse;
import com.ccpm.guardaparques.service.ParqueService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/parques")
public class ParqueController {

    private final ParqueService parqueService;

    public ParqueController(ParqueService parqueService) {
        this.parqueService = parqueService;
    }

    @GetMapping
    public ResponseEntity<List<ParqueResponse>> listar() {
        List<ParqueResponse> parques = parqueService.listar();
        return ResponseEntity.ok(parques);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ParqueResponse> buscarPorId(@PathVariable Long id) {
        ParqueResponse response = parqueService.buscarPorId(id);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<ParqueResponse> registrar(@Valid @RequestBody ParqueRequest request) {
        ParqueResponse response = parqueService.registrar(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ParqueResponse> actualizarPorId(@PathVariable Long id,
                                                          @Valid @RequestBody ParqueRequest request) {
        ParqueResponse response = parqueService.actualizarPorId(id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ParqueResponse> eliminarPorId(@PathVariable Long id) {
        ParqueResponse response = parqueService.eliminarPorId(id);
        return ResponseEntity.ok(response);
    }
}
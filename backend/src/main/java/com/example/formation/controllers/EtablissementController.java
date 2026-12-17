package com.example.formation.controllers;

import com.example.formation.dto.EtablissementDTO;
import com.example.formation.services.EtablissementServiceImpl;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/etablissements")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class EtablissementController {

    private final EtablissementServiceImpl etablissementService;

    @GetMapping
    public ResponseEntity<List<EtablissementDTO>> getAll(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String niveau,
            @RequestParam(required = false) String milieu) {
        return ResponseEntity.ok(etablissementService.searchEtablissements(q, niveau, milieu));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EtablissementDTO> getById(@PathVariable String id) {
        return ResponseEntity.ok(etablissementService.getEtablissementById(id));
    }

    @PostMapping
    public ResponseEntity<EtablissementDTO> create(@Valid @RequestBody EtablissementDTO dto) {
        return new ResponseEntity<>(etablissementService.createEtablissement(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EtablissementDTO> update(@PathVariable String id, @Valid @RequestBody EtablissementDTO dto) {
        return ResponseEntity.ok(etablissementService.updateEtablissement(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        etablissementService.deleteEtablissement(id);
        return ResponseEntity.noContent().build();
    }
}

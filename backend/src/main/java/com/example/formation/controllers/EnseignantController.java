package com.example.formation.controllers;

import com.example.formation.dto.EnseignantDTO;
import com.example.formation.services.EnseignantServiceImpl;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/enseignants")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class EnseignantController {

    private final EnseignantServiceImpl enseignantService;

    @GetMapping
    public ResponseEntity<List<EnseignantDTO>> getAll(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String sexe,
            @RequestParam(required = false) String etablissementId) {
        return ResponseEntity.ok(enseignantService.searchEnseignants(q, sexe, etablissementId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EnseignantDTO> getById(@PathVariable String id) {
        return ResponseEntity.ok(enseignantService.getEnseignantById(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<EnseignantDTO>> search(@RequestParam String q) {
        return ResponseEntity.ok(enseignantService.searchEnseignants(q));
    }

    @GetMapping("/etablissement/{etablissementId}")
    public ResponseEntity<List<EnseignantDTO>> getByEtablissement(@PathVariable String etablissementId) {
        return ResponseEntity.ok(enseignantService.getEnseignantsByEtablissementId(etablissementId));
    }

    @PostMapping
    public ResponseEntity<EnseignantDTO> create(@Valid @RequestBody EnseignantDTO dto) {
        return new ResponseEntity<>(enseignantService.createEnseignant(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EnseignantDTO> update(@PathVariable String id, @Valid @RequestBody EnseignantDTO dto) {
        return ResponseEntity.ok(enseignantService.updateEnseignant(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        enseignantService.deleteEnseignant(id);
        return ResponseEntity.noContent().build();
    }
}

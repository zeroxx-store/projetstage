package com.example.formation.controllers;

import com.example.formation.dto.FormationDTO;
import com.example.formation.services.FormationServiceImpl;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/formations")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class FormationController {

    private final FormationServiceImpl formationService;

    @GetMapping
    public ResponseEntity<List<FormationDTO>> getAll() {
        return ResponseEntity.ok(formationService.getAllFormations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<FormationDTO> getById(@PathVariable String id) {
        return ResponseEntity.ok(formationService.getFormationById(id));
    }

    @PostMapping
    public ResponseEntity<FormationDTO> create(@Valid @RequestBody FormationDTO dto) {
        return new ResponseEntity<>(formationService.createFormation(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<FormationDTO> update(@PathVariable String id, @Valid @RequestBody FormationDTO dto) {
        return ResponseEntity.ok(formationService.updateFormation(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        formationService.deleteFormation(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{formationId}/enseignants")
    public ResponseEntity<FormationDTO> addEnseignant(
            @PathVariable String formationId,
            @RequestBody String enseignantId) {
        enseignantId = enseignantId.replace("\"", "").trim();
        return ResponseEntity.ok(formationService.addEnseignantToFormation(formationId, enseignantId));
    }

    @DeleteMapping("/{formationId}/enseignants/{enseignantId}")
    public ResponseEntity<Void> removeEnseignant(
            @PathVariable String formationId,
            @PathVariable String enseignantId) {
        formationService.removeEnseignantFromFormation(formationId, enseignantId);
        return ResponseEntity.noContent().build();
    }
}

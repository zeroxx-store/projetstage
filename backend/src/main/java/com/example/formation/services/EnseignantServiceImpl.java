package com.example.formation.services;

import com.example.formation.dto.EnseignantDTO;
import com.example.formation.exception.BadRequestException;
import com.example.formation.exception.ResourceNotFoundException;
import com.example.formation.models.Enseignant;
import com.example.formation.repositories.EnseignantRepository;
import com.example.formation.repositories.EtablissementRepository;
import com.example.formation.repositories.FormationRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EnseignantServiceImpl implements EnseignantService {

    private static final Logger log = LoggerFactory.getLogger(EnseignantServiceImpl.class);

    private final EnseignantRepository enseignantRepository;
    private final EtablissementRepository etablissementRepository;
    private final FormationRepository formationRepository;

    @Override
    public List<EnseignantDTO> getAllEnseignants() {
        log.info("Récupération de tous les enseignants");
        return enseignantRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public EnseignantDTO getEnseignantById(String id) {
        log.info("Récupération de l'enseignant ID: {}", id);
        Enseignant enseignant = enseignantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enseignant non trouvé avec l'ID: " + id));
        return convertToDTO(enseignant);
    }

    @Override
    public List<EnseignantDTO> searchEnseignants(String q) {
        log.info("Recherche d'enseignants: {}", q);
        if (q == null || q.trim().isEmpty()) {
            return getAllEnseignants();
        }
        String trimmed = q.trim();
        List<Enseignant> results = enseignantRepository.findByNomContainingIgnoreCase(trimmed);
        enseignantRepository.findByPpr(trimmed).ifPresent(ens -> {
            if (results.stream().noneMatch(e -> e.getId().equals(ens.getId()))) {
                results.add(ens);
            }
        });
        return results.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EnseignantDTO> searchEnseignants(String q, String sexe, String etablissementId) {
        log.info("Recherche d'enseignants avec filtres - q: {}, sexe: {}, etablissementId: {}", q, sexe, etablissementId);
        List<Enseignant> all = enseignantRepository.findAll();
        if (etablissementId != null && !etablissementId.isEmpty()) {
            all = all.stream().filter(e -> etablissementId.equals(e.getEtablissementId())).collect(Collectors.toList());
        }
        if (sexe != null && !sexe.isEmpty()) {
            all = all.stream().filter(e -> sexe.equals(e.getSexe())).collect(Collectors.toList());
        }
        if (q != null && !q.trim().isEmpty()) {
            String trimmed = q.trim().toLowerCase();
            all = all.stream().filter(e -> (e.getNom() != null && e.getNom().toLowerCase().contains(trimmed))
                    || (e.getPpr() != null && e.getPpr().toLowerCase().contains(trimmed))).collect(Collectors.toList());
        }
        return all.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EnseignantDTO> getEnseignantsByEtablissementId(String etablissementId) {
        log.info("Récupération des enseignants de l'établissement ID: {}", etablissementId);
        return enseignantRepository.findByEtablissementId(etablissementId).stream()
                .map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EnseignantDTO> getEnseignantsBySexe(String sexe) {
        log.info("Filtrage par sexe: {}", sexe);
        return enseignantRepository.findBySexe(sexe).stream()
                .map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public EnseignantDTO createEnseignant(EnseignantDTO dto) {
        log.info("Création d'un enseignant PPR: {}", dto.getPpr());
        if (enseignantRepository.existsByPpr(dto.getPpr())) {
            throw new BadRequestException("Un enseignant avec ce PPR existe déjà");
        }
        if (!etablissementRepository.existsById(dto.getEtablissementId())) {
            throw new BadRequestException("L'établissement spécifié n'existe pas");
        }
        Enseignant enseignant = convertToEntity(dto);
        Enseignant saved = enseignantRepository.save(enseignant);
        log.info("Enseignant créé avec ID: {}", saved.getId());
        return convertToDTO(saved);
    }

    @Override
    public EnseignantDTO updateEnseignant(String id, EnseignantDTO dto) {
        log.info("Mise à jour de l'enseignant ID: {}", id);
        Enseignant existing = enseignantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enseignant non trouvé avec l'ID: " + id));

        if (!existing.getPpr().equals(dto.getPpr()) && enseignantRepository.existsByPpr(dto.getPpr())) {
            throw new BadRequestException("Un enseignant avec ce PPR existe déjà");
        }
        if (!etablissementRepository.existsById(dto.getEtablissementId())) {
            throw new BadRequestException("L'établissement spécifié n'existe pas");
        }

        existing.setPpr(dto.getPpr());
        existing.setNom(dto.getNom());
        existing.setSexe(dto.getSexe());
        existing.setEtablissementId(dto.getEtablissementId());

        Enseignant updated = enseignantRepository.save(existing);
        log.info("Enseignant ID: {} mis à jour", id);
        return convertToDTO(updated);
    }

    @Override
    public void deleteEnseignant(String id) {
        log.info("Suppression de l'enseignant ID: {}", id);
        Enseignant enseignant = enseignantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enseignant non trouvé avec l'ID: " + id));

        long formationsFutures = formationRepository.countByEnseignantIdAndDateAfter(id, new Date());
        if (formationsFutures > 0) {
            throw new BadRequestException("Impossible de supprimer : l'enseignant est inscrit à " + formationsFutures + " formation(s) future(s)");
        }

        enseignantRepository.deleteById(id);
        log.info("Enseignant ID: {} supprimé", id);
    }

    private EnseignantDTO convertToDTO(Enseignant enseignant) {
        EnseignantDTO dto = new EnseignantDTO();
        dto.setId(enseignant.getId());
        dto.setPpr(enseignant.getPpr());
        dto.setNom(enseignant.getNom());
        dto.setSexe(enseignant.getSexe());
        dto.setEtablissementId(enseignant.getEtablissementId());
        etablissementRepository.findById(enseignant.getEtablissementId())
                .ifPresent(etab -> dto.setEtablissementNom(etab.getNom()));
        return dto;
    }

    private Enseignant convertToEntity(EnseignantDTO dto) {
        Enseignant enseignant = new Enseignant();
        enseignant.setId(dto.getId());
        enseignant.setPpr(dto.getPpr());
        enseignant.setNom(dto.getNom());
        enseignant.setSexe(dto.getSexe());
        enseignant.setEtablissementId(dto.getEtablissementId());
        return enseignant;
    }
}

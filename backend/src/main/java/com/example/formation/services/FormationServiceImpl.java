package com.example.formation.services;

import com.example.formation.dto.EnseignantDTO;
import com.example.formation.dto.FormationDTO;
import com.example.formation.exception.BadRequestException;
import com.example.formation.exception.ResourceNotFoundException;
import com.example.formation.models.Formation;
import com.example.formation.repositories.EnseignantRepository;
import com.example.formation.repositories.EtablissementRepository;
import com.example.formation.repositories.FormationRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FormationServiceImpl implements FormationService {

    private static final Logger log = LoggerFactory.getLogger(FormationServiceImpl.class);

    private final FormationRepository formationRepository;
    private final EnseignantRepository enseignantRepository;
    private final EtablissementRepository etablissementRepository;

    @Override
    public List<FormationDTO> getAllFormations() {
        log.info("Récupération de toutes les formations");
        return formationRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public FormationDTO getFormationById(String id) {
        log.info("Récupération de la formation ID: {}", id);
        Formation formation = formationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Formation non trouvée avec l'ID: " + id));
        return convertToDTO(formation);
    }

    @Override
    public FormationDTO createFormation(FormationDTO dto) {
        log.info("Création d'une formation: {}", dto.getTitre());
        if (dto.getDate() != null && dto.getDate().before(new Date())) {
            throw new BadRequestException("La date de la formation doit être dans le futur");
        }
        Formation formation = convertToEntity(dto);
        Formation saved = formationRepository.save(formation);
        log.info("Formation créée avec ID: {}", saved.getId());
        return convertToDTO(saved);
    }

    @Override
    public FormationDTO updateFormation(String id, FormationDTO dto) {
        log.info("Mise à jour de la formation ID: {}", id);
        Formation existing = formationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Formation non trouvée avec l'ID: " + id));

        existing.setTitre(dto.getTitre());
        existing.setDate(dto.getDate());
        existing.setLieu(dto.getLieu());
        existing.setDescription(dto.getDescription());
        existing.setService(dto.getService());
        existing.setEnseignantsIds(dto.getEnseignantsIds());

        Formation updated = formationRepository.save(existing);
        log.info("Formation ID: {} mise à jour", id);
        return convertToDTO(updated);
    }

    @Override
    public void deleteFormation(String id) {
        log.info("Suppression de la formation ID: {}", id);
        Formation formation = formationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Formation non trouvée avec l'ID: " + id));

        if (formation.getDate().before(new Date())) {
            throw new BadRequestException("Impossible de supprimer une formation passée");
        }

        formationRepository.deleteById(id);
        log.info("Formation ID: {} supprimée", id);
    }

    @Override
    public FormationDTO addEnseignantToFormation(String formationId, String enseignantId) {
        log.info("Ajout de l'enseignant {} à la formation {}", enseignantId, formationId);
        Formation formation = formationRepository.findById(formationId)
                .orElseThrow(() -> new ResourceNotFoundException("Formation non trouvée avec l'ID: " + formationId));

        if (!enseignantRepository.existsById(enseignantId)) {
            throw new ResourceNotFoundException("Enseignant non trouvé avec l'ID: " + enseignantId);
        }

        if (formation.getEnseignantsIds() == null) {
            formation.setEnseignantsIds(new ArrayList<>());
        }

        if (formation.getEnseignantsIds().contains(enseignantId)) {
            throw new BadRequestException("Cet enseignant est déjà inscrit à cette formation");
        }

        formation.getEnseignantsIds().add(enseignantId);
        Formation updated = formationRepository.save(formation);
        log.info("Enseignant {} ajouté à la formation {}", enseignantId, formationId);
        return convertToDTO(updated);
    }

    @Override
    public void removeEnseignantFromFormation(String formationId, String enseignantId) {
        log.info("Retrait de l'enseignant {} de la formation {}", enseignantId, formationId);
        Formation formation = formationRepository.findById(formationId)
                .orElseThrow(() -> new ResourceNotFoundException("Formation non trouvée avec l'ID: " + formationId));

        if (formation.getEnseignantsIds() == null || !formation.getEnseignantsIds().contains(enseignantId)) {
            throw new BadRequestException("Cet enseignant n'est pas inscrit à cette formation");
        }

        formation.getEnseignantsIds().remove(enseignantId);
        formationRepository.save(formation);
        log.info("Enseignant {} retiré de la formation {}", enseignantId, formationId);
    }

    private FormationDTO convertToDTO(Formation formation) {
        FormationDTO dto = new FormationDTO();
        dto.setId(formation.getId());
        dto.setTitre(formation.getTitre());
        dto.setDate(formation.getDate());
        dto.setLieu(formation.getLieu());
        dto.setDescription(formation.getDescription());
        dto.setService(formation.getService());
        dto.setEnseignantsIds(formation.getEnseignantsIds());

        if (formation.getEnseignantsIds() != null) {
            List<EnseignantDTO> enseignants = new ArrayList<>();
            for (String ensId : formation.getEnseignantsIds()) {
                enseignantRepository.findById(ensId).ifPresent(ens -> {
                    EnseignantDTO ensDTO = new EnseignantDTO();
                    ensDTO.setId(ens.getId());
                    ensDTO.setPpr(ens.getPpr());
                    ensDTO.setNom(ens.getNom());
                    ensDTO.setSexe(ens.getSexe());
                    ensDTO.setEtablissementId(ens.getEtablissementId());
                    etablissementRepository.findById(ens.getEtablissementId())
                            .ifPresent(etab -> ensDTO.setEtablissementNom(etab.getNom()));
                    enseignants.add(ensDTO);
                });
            }
            dto.setEnseignants(enseignants);
            dto.setNombreBeneficiaires(enseignants.size());
        } else {
            dto.setEnseignants(new ArrayList<>());
            dto.setNombreBeneficiaires(0);
        }
        return dto;
    }

    private Formation convertToEntity(FormationDTO dto) {
        Formation formation = new Formation();
        formation.setId(dto.getId());
        formation.setTitre(dto.getTitre());
        formation.setDate(dto.getDate());
        formation.setLieu(dto.getLieu());
        formation.setDescription(dto.getDescription());
        formation.setService(dto.getService());
        formation.setEnseignantsIds(dto.getEnseignantsIds());
        return formation;
    }
}

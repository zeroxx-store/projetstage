package com.example.formation.services;

import com.example.formation.dto.EtablissementDTO;
import com.example.formation.exception.BadRequestException;
import com.example.formation.exception.ResourceNotFoundException;
import com.example.formation.models.Etablissement;
import com.example.formation.repositories.EtablissementRepository;
import com.example.formation.repositories.EnseignantRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EtablissementServiceImpl implements EtablissementService {

    private static final Logger log = LoggerFactory.getLogger(EtablissementServiceImpl.class);

    private final EtablissementRepository etablissementRepository;
    private final EnseignantRepository enseignantRepository;

    @Override
    public List<EtablissementDTO> getAllEtablissements() {
        log.info("Récupération de tous les établissements");
        return etablissementRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public EtablissementDTO getEtablissementById(String id) {
        log.info("Récupération de l'établissement ID: {}", id);
        Etablissement etablissement = etablissementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Établissement non trouvé avec l'ID: " + id));
        return convertToDTO(etablissement);
    }

    @Override
    public List<EtablissementDTO> searchEtablissements(String nom) {
        log.info("Recherche d'établissements par nom: {}", nom);
        if (nom == null || nom.trim().isEmpty()) {
            return getAllEtablissements();
        }
        return etablissementRepository.findByNomContainingIgnoreCase(nom.trim())
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EtablissementDTO> searchEtablissements(String q, String niveau, String milieu) {
        log.info("Recherche d'établissements avec filtres - q: {}, niveau: {}, milieu: {}", q, niveau, milieu);
        List<Etablissement> all = etablissementRepository.findAll();
        if (niveau != null && !niveau.isEmpty()) {
            all = all.stream().filter(e -> niveau.equals(e.getNiveau())).collect(Collectors.toList());
        }
        if (milieu != null && !milieu.isEmpty()) {
            all = all.stream().filter(e -> milieu.equals(e.getMilieu())).collect(Collectors.toList());
        }
        if (q != null && !q.trim().isEmpty()) {
            String trimmed = q.trim().toLowerCase();
            all = all.stream().filter(e -> e.getNom().toLowerCase().contains(trimmed)).collect(Collectors.toList());
        }
        return all.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EtablissementDTO> getEtablissementsByNiveau(String niveau) {
        log.info("Filtrage par niveau: {}", niveau);
        return etablissementRepository.findByNiveau(niveau)
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EtablissementDTO> getEtablissementsByMilieu(String milieu) {
        log.info("Filtrage par milieu: {}", milieu);
        return etablissementRepository.findByMilieu(milieu)
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public EtablissementDTO createEtablissement(EtablissementDTO dto) {
        log.info("Création d'un établissement: {}", dto.getNom());
        if (etablissementRepository.existsByNom(dto.getNom())) {
            throw new BadRequestException("Un établissement avec ce nom existe déjà");
        }
        Etablissement etablissement = convertToEntity(dto);
        Etablissement saved = etablissementRepository.save(etablissement);
        log.info("Établissement créé avec ID: {}", saved.getId());
        return convertToDTO(saved);
    }

    @Override
    public EtablissementDTO updateEtablissement(String id, EtablissementDTO dto) {
        log.info("Mise à jour de l'établissement ID: {}", id);
        Etablissement existing = etablissementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Établissement non trouvé avec l'ID: " + id));

        if (!existing.getNom().equals(dto.getNom()) && etablissementRepository.existsByNom(dto.getNom())) {
            throw new BadRequestException("Un établissement avec ce nom existe déjà");
        }

        existing.setNom(dto.getNom());
        existing.setNiveau(dto.getNiveau());
        existing.setMilieu(dto.getMilieu());

        Etablissement updated = etablissementRepository.save(existing);
        log.info("Établissement ID: {} mis à jour", id);
        return convertToDTO(updated);
    }

    @Override
    public void deleteEtablissement(String id) {
        log.info("Suppression de l'établissement ID: {}", id);
        Etablissement etablissement = etablissementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Établissement non trouvé avec l'ID: " + id));

        long count = enseignantRepository.countByEtablissementId(id);
        if (count > 0) {
            throw new BadRequestException("Impossible de supprimer : " + count + " enseignant(s) sont attachés à cet établissement");
        }

        etablissementRepository.deleteById(id);
        log.info("Établissement ID: {} supprimé", id);
    }

    private EtablissementDTO convertToDTO(Etablissement etablissement) {
        EtablissementDTO dto = new EtablissementDTO();
        dto.setId(etablissement.getId());
        dto.setNom(etablissement.getNom());
        dto.setNiveau(etablissement.getNiveau());
        dto.setMilieu(etablissement.getMilieu());
        return dto;
    }

    private Etablissement convertToEntity(EtablissementDTO dto) {
        Etablissement etablissement = new Etablissement();
        etablissement.setId(dto.getId());
        etablissement.setNom(dto.getNom());
        etablissement.setNiveau(dto.getNiveau());
        etablissement.setMilieu(dto.getMilieu());
        return etablissement;
    }
}

package com.example.formation.services;

import com.example.formation.dto.EnseignantDTO;
import java.util.List;

public interface EnseignantService {
    List<EnseignantDTO> getAllEnseignants();
    EnseignantDTO getEnseignantById(String id);
    List<EnseignantDTO> searchEnseignants(String q);
    List<EnseignantDTO> searchEnseignants(String q, String sexe, String etablissementId);
    List<EnseignantDTO> getEnseignantsByEtablissementId(String etablissementId);
    List<EnseignantDTO> getEnseignantsBySexe(String sexe);
    EnseignantDTO createEnseignant(EnseignantDTO dto);
    EnseignantDTO updateEnseignant(String id, EnseignantDTO dto);
    void deleteEnseignant(String id);
}

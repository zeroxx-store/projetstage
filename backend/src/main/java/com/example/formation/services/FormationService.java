package com.example.formation.services;

import com.example.formation.dto.FormationDTO;
import java.util.List;

public interface FormationService {
    List<FormationDTO> getAllFormations();
    FormationDTO getFormationById(String id);
    FormationDTO createFormation(FormationDTO dto);
    FormationDTO updateFormation(String id, FormationDTO dto);
    void deleteFormation(String id);
    FormationDTO addEnseignantToFormation(String formationId, String enseignantId);
    void removeEnseignantFromFormation(String formationId, String enseignantId);
}

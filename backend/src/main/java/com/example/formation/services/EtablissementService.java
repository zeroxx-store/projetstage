package com.example.formation.services;

import com.example.formation.dto.EtablissementDTO;
import java.util.List;

public interface EtablissementService {
    List<EtablissementDTO> getAllEtablissements();
    EtablissementDTO getEtablissementById(String id);
    List<EtablissementDTO> searchEtablissements(String nom);
    List<EtablissementDTO> searchEtablissements(String q, String niveau, String milieu);
    List<EtablissementDTO> getEtablissementsByNiveau(String niveau);
    List<EtablissementDTO> getEtablissementsByMilieu(String milieu);
    EtablissementDTO createEtablissement(EtablissementDTO dto);
    EtablissementDTO updateEtablissement(String id, EtablissementDTO dto);
    void deleteEtablissement(String id);
}

package com.example.formation.services;

import com.example.formation.dto.StatistiqueDTO;
import java.util.Date;

public interface StatistiqueService {
    StatistiqueDTO getStatistiques(Date debut, Date fin, String service, String niveau, String milieu);
}

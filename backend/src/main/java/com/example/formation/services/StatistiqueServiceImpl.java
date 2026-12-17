package com.example.formation.services;

import com.example.formation.dto.StatistiqueDTO;
import com.example.formation.dto.StatistiqueDTO.RepartitionItem;
import com.example.formation.models.Enseignant;
import com.example.formation.models.Etablissement;
import com.example.formation.models.Formation;
import com.example.formation.repositories.EnseignantRepository;
import com.example.formation.repositories.EtablissementRepository;
import com.example.formation.repositories.FormationRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StatistiqueServiceImpl implements StatistiqueService {

    private static final Logger log = LoggerFactory.getLogger(StatistiqueServiceImpl.class);

    private final FormationRepository formationRepository;
    private final EnseignantRepository enseignantRepository;
    private final EtablissementRepository etablissementRepository;

    @Override
    public StatistiqueDTO getStatistiques(Date debut, Date fin, String service, String niveau, String milieu) {
        log.info("Génération des statistiques - debut: {}, fin: {}, service: {}, niveau: {}, milieu: {}",
                debut, fin, service, niveau, milieu);

        List<Formation> formations = loadFilteredFormations(debut, fin, service);
        Set<String> enseignantIds = extractEnseignantIds(formations);

        List<Enseignant> enseignants = new ArrayList<>(enseignantRepository.findAllById(enseignantIds));
        enseignants = filterByNiveauAndMilieu(enseignants, niveau, milieu);

        StatistiqueDTO stats = new StatistiqueDTO();
        stats.setTotalBeneficiaires(enseignants.size());
        stats.setRepartitionSexe(calculateRepartitionSexe(enseignants));
        stats.setRepartitionEtablissement(calculateRepartitionEtablissement(enseignants));
        stats.setRepartitionDirection(calculateRepartitionDirection(enseignants));
        stats.setRepartitionNiveau(calculateRepartitionNiveau(enseignants));
        stats.setRepartitionMilieu(calculateRepartitionMilieu(enseignants));

        log.info("Statistiques générées - Total bénéficiaires: {}", stats.getTotalBeneficiaires());
        return stats;
    }

    private List<Formation> loadFilteredFormations(Date debut, Date fin, String service) {
        List<Formation> formations;
        if (debut != null && fin != null) {
            formations = formationRepository.findByDateBetween(debut, fin);
        } else {
            formations = formationRepository.findAll();
        }
        if (service != null && !service.isEmpty()) {
            formations = formations.stream()
                    .filter(f -> service.equals(f.getService()))
                    .collect(Collectors.toList());
        }
        return formations;
    }

    private Set<String> extractEnseignantIds(List<Formation> formations) {
        Set<String> ids = new HashSet<>();
        for (Formation f : formations) {
            if (f.getEnseignantsIds() != null) {
                ids.addAll(f.getEnseignantsIds());
            }
        }
        return ids;
    }

    private List<Enseignant> filterByNiveauAndMilieu(List<Enseignant> enseignants, String niveau, String milieu) {
        if (niveau == null && milieu == null) return enseignants;

        List<String> etablissementIds = etablissementRepository.findAll().stream()
                .filter(e -> niveau == null || e.getNiveau().equals(niveau))
                .filter(e -> milieu == null || e.getMilieu().equals(milieu))
                .map(Etablissement::getId)
                .collect(Collectors.toList());

        return enseignants.stream()
                .filter(e -> etablissementIds.contains(e.getEtablissementId()))
                .collect(Collectors.toList());
    }

    private Map<String, Long> calculateRepartitionSexe(List<Enseignant> enseignants) {
        return enseignants.stream()
                .collect(Collectors.groupingBy(Enseignant::getSexe, Collectors.counting()));
    }

    private List<RepartitionItem> calculateRepartitionEtablissement(List<Enseignant> enseignants) {
        Map<String, Long> etabCount = enseignants.stream()
                .collect(Collectors.groupingBy(Enseignant::getEtablissementId, Collectors.counting()));

        return etabCount.entrySet().stream()
                .map(entry -> {
                    var etab = etablissementRepository.findById(entry.getKey());
                    return etab.map(e -> new RepartitionItem(e.getNom(), entry.getValue())).orElse(null);
                })
                .filter(Objects::nonNull)
                .sorted((a, b) -> Long.compare(b.getCount(), a.getCount()))
                .collect(Collectors.toList());
    }

    private List<RepartitionItem> calculateRepartitionDirection(List<Enseignant> enseignants) {
        Map<String, String> niveauDirectionMap = Map.of(
                "primaire", "Primaire",
                "college", "Collège",
                "lycee", "Lycée"
        );
        Map<String, Long> directionCount = new HashMap<>();
        for (Enseignant enseignant : enseignants) {
            etablissementRepository.findById(enseignant.getEtablissementId()).ifPresent(etab -> {
                String dir = niveauDirectionMap.getOrDefault(etab.getNiveau(), etab.getNiveau());
                directionCount.merge(dir, 1L, Long::sum);
            });
        }
        return directionCount.entrySet().stream()
                .map(e -> new RepartitionItem(e.getKey(), e.getValue()))
                .sorted((a, b) -> Long.compare(b.getCount(), a.getCount()))
                .collect(Collectors.toList());
    }

    private List<RepartitionItem> calculateRepartitionNiveau(List<Enseignant> enseignants) {
        Map<String, Long> niveauCount = new HashMap<>();
        for (Enseignant enseignant : enseignants) {
            etablissementRepository.findById(enseignant.getEtablissementId()).ifPresent(etab ->
                    niveauCount.merge(etab.getNiveau(), 1L, Long::sum));
        }
        return niveauCount.entrySet().stream()
                .map(e -> new RepartitionItem(e.getKey(), e.getValue()))
                .sorted((a, b) -> Long.compare(b.getCount(), a.getCount()))
                .collect(Collectors.toList());
    }

    private List<RepartitionItem> calculateRepartitionMilieu(List<Enseignant> enseignants) {
        Map<String, Long> milieuCount = new HashMap<>();
        for (Enseignant enseignant : enseignants) {
            etablissementRepository.findById(enseignant.getEtablissementId()).ifPresent(etab ->
                    milieuCount.merge(etab.getMilieu(), 1L, Long::sum));
        }
        return milieuCount.entrySet().stream()
                .map(e -> new RepartitionItem(e.getKey(), e.getValue()))
                .sorted((a, b) -> Long.compare(b.getCount(), a.getCount()))
                .collect(Collectors.toList());
    }
}

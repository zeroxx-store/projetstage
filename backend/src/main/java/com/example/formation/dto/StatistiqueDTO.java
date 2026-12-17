package com.example.formation.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StatistiqueDTO {
    private long totalBeneficiaires;
    private Map<String, Long> repartitionSexe;
    private List<RepartitionItem> repartitionEtablissement;
    private List<RepartitionItem> repartitionDirection;
    private List<RepartitionItem> repartitionNiveau;
    private List<RepartitionItem> repartitionMilieu;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RepartitionItem {
        private String nom;
        private long count;
    }
}

package com.example.formation;

import com.example.formation.models.Enseignant;
import com.example.formation.models.Etablissement;
import com.example.formation.models.Formation;
import com.example.formation.models.User;
import com.example.formation.repositories.EnseignantRepository;
import com.example.formation.repositories.EtablissementRepository;
import com.example.formation.repositories.FormationRepository;
import com.example.formation.repositories.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.Arrays;
import java.util.Date;

@SpringBootApplication
public class FormationApplication {

    private static final Logger log = LoggerFactory.getLogger(FormationApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(FormationApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(
            EtablissementRepository etablissementRepo,
            EnseignantRepository enseignantRepo,
            FormationRepository formationRepo,
            UserRepository userRepo,
            PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepo.existsByUsername("admin")) {
                userRepo.save(new User(null, "admin", passwordEncoder.encode("admin123"), "ADMIN"));
                log.info("Utilisateur admin créé avec succès");
            }

            etablissementRepo.deleteAll();
            enseignantRepo.deleteAll();
            formationRepo.deleteAll();

            log.info("Insertion des données de test...");

            Etablissement e1 = new Etablissement(null, "Ibn Sina", "college", "urbain");
            Etablissement e2 = new Etablissement(null, "Al Zahra", "lycee", "rural");
            Etablissement e3 = new Etablissement(null, "Al Nahda", "primaire", "urbain");
            Etablissement e4 = new Etablissement(null, "Al Amal", "college", "rural");
            etablissementRepo.saveAll(Arrays.asList(e1, e2, e3, e4));

            Enseignant ens1 = new Enseignant(null, "PPR001", "Ahmed Mohamed", "M", e1.getId());
            Enseignant ens2 = new Enseignant(null, "PPR002", "Fatima Zahra", "F", e2.getId());
            Enseignant ens3 = new Enseignant(null, "PPR003", "Mohamed Ali", "M", e3.getId());
            Enseignant ens4 = new Enseignant(null, "PPR004", "Sara Ahmed", "F", e1.getId());
            Enseignant ens5 = new Enseignant(null, "PPR005", "Youssef Hassan", "M", e4.getId());
            Enseignant ens6 = new Enseignant(null, "PPR006", "Laila Omar", "F", e2.getId());
            enseignantRepo.saveAll(Arrays.asList(ens1, ens2, ens3, ens4, ens5, ens6));

            Formation f1 = new Formation(null, "Formation en Mathématiques",
                    new Date(System.currentTimeMillis() + 7L * 24 * 60 * 60 * 1000),
                    "Centre Régional de Formation", "Formation sur les méthodes modernes d'enseignement des mathématiques", "DSI",
                    Arrays.asList(ens1.getId(), ens2.getId(), ens3.getId()));

            Formation f2 = new Formation(null, "Formation en Sciences",
                    new Date(System.currentTimeMillis() + 14L * 24 * 60 * 60 * 1000),
                    "Centre Régional des Sciences", "Formation sur l'enseignement des sciences expérimentales", "DPE",
                    Arrays.asList(ens4.getId(), ens5.getId(), ens6.getId()));

            Formation f3 = new Formation(null, "Formation en Langue Française",
                    new Date(System.currentTimeMillis() + 21L * 24 * 60 * 60 * 1000),
                    "Centre Régional des Langues", "Formation sur les méthodes d'enseignement de la langue française", "DSI",
                    Arrays.asList(ens1.getId(), ens4.getId(), ens6.getId()));

            formationRepo.saveAll(Arrays.asList(f1, f2, f3));

            log.info("========================================");
            log.info("✅ Données de test insérées avec succès !");
            log.info("📊 Établissements: {}", etablissementRepo.count());
            log.info("👨‍🏫 Enseignants: {}", enseignantRepo.count());
            log.info("📚 Formations: {}", formationRepo.count());
            log.info("========================================");
            log.info("🚀 Application démarrée sur http://localhost:8080");
        };
    }
}

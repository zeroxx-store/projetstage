package com.example.formation.repositories;

import com.example.formation.models.Etablissement;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EtablissementRepository extends MongoRepository<Etablissement, String> {
    Optional<Etablissement> findByNom(String nom);
    List<Etablissement> findByNomContainingIgnoreCase(String nom);
    List<Etablissement> findByNiveau(String niveau);
    List<Etablissement> findByMilieu(String milieu);
    boolean existsByNom(String nom);
}

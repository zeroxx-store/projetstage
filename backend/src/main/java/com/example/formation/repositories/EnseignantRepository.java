package com.example.formation.repositories;

import com.example.formation.models.Enseignant;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EnseignantRepository extends MongoRepository<Enseignant, String> {
    Optional<Enseignant> findByPpr(String ppr);
    List<Enseignant> findByEtablissementId(String etablissementId);
    List<Enseignant> findByNomContainingIgnoreCase(String nom);
    List<Enseignant> findBySexe(String sexe);
    boolean existsByPpr(String ppr);
    long countByEtablissementId(String etablissementId);
}

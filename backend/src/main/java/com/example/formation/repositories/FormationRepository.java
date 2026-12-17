package com.example.formation.repositories;

import com.example.formation.models.Formation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.Date;
import java.util.List;

@Repository
public interface FormationRepository extends MongoRepository<Formation, String> {
    List<Formation> findByDateBetween(Date debut, Date fin);
    List<Formation> findByService(String service);
    List<Formation> findByDateAfter(Date date);

    @Query("{ 'enseignantsIds' : { $regex: ?0 } }")
    List<Formation> findByEnseignantId(String enseignantId);

    @Query(value = "{ 'enseignantsIds' : ?0, 'date' : { $gte: ?1 } }", count = true)
    long countByEnseignantIdAndDateAfter(String enseignantId, Date date);

    @Query("{ 'date' : { $gte: ?0, $lte: ?1 } }")
    List<Formation> findFormationsBetweenDates(Date debut, Date fin);
}

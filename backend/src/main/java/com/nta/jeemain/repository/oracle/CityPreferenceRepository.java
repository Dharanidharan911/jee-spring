package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.CityPreference;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CityPreferenceRepository extends MongoRepository<CityPreference, String> {
    List<CityPreference> findByRegId(String regId);
}

package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.CityPreference;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CityPreferenceRepository extends JpaRepository<CityPreference, Long> {
    List<CityPreference> findByRegId(String regId);
}

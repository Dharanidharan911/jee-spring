package com.nta.jeemain.repository.mongo;

import com.nta.jeemain.document.Challenge;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface ChallengeRepository extends MongoRepository<Challenge, String> {
    List<Challenge> findByRegId(String regId);
    List<Challenge> findByShiftIdAndChallengeStatus(String shiftId, String status);
    long countByRegIdAndShiftId(String regId, String shiftId);
}

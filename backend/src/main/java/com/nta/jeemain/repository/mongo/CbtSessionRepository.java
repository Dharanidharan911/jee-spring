package com.nta.jeemain.repository.mongo;

import com.nta.jeemain.document.CbtSession;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface CbtSessionRepository extends MongoRepository<CbtSession, String> {
    Optional<CbtSession> findByRegId(String regId);
    Optional<CbtSession> findByRegIdAndShiftId(String regId, String shiftId);
    boolean existsByRegIdAndShiftId(String regId, String shiftId);
}

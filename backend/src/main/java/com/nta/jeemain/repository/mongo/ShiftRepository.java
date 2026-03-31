package com.nta.jeemain.repository.mongo;

import com.nta.jeemain.document.Shift;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface ShiftRepository extends MongoRepository<Shift, String> {
    Optional<Shift> findBySessionId(String sessionId);
}

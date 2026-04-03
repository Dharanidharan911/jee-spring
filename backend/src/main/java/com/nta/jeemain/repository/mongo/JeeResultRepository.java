package com.nta.jeemain.repository.mongo;

import com.nta.jeemain.document.Result;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface JeeResultRepository extends MongoRepository<Result, String> {
    Optional<Result> findByCandidateIdAndSessionId(String candidateId, String sessionId);
    List<Result> findBySessionId(String sessionId);
    long countBySessionId(String sessionId);
}

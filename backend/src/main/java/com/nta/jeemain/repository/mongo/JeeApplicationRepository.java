package com.nta.jeemain.repository.mongo;

import com.nta.jeemain.document.Application;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface JeeApplicationRepository extends MongoRepository<Application, String> {
    List<Application> findByCandidateId(String candidateId);
    Optional<Application> findByCandidateIdAndSessionId(String candidateId, String sessionId);
    List<Application> findBySessionId(String sessionId);
}

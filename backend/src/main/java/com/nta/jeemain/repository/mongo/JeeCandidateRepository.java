package com.nta.jeemain.repository.mongo;

import com.nta.jeemain.document.Candidate;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface JeeCandidateRepository extends MongoRepository<Candidate, String> {
    Optional<Candidate> findByEmail(String email);
    Optional<Candidate> findByApplicationNumber(String applicationNumber);
}

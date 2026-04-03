package com.nta.jeemain.repository.mongo;

import com.nta.jeemain.document.Session;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface JeeSessionRepository extends MongoRepository<Session, String> {
    List<Session> findByStatus(Session.SessionStatus status);
}

package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Registration;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface RegistrationRepository extends MongoRepository<Registration, String> {
    List<Registration> findByStudent_StudentId(String studentId);
    boolean existsByStudent_StudentIdAndSession_SessionId(String studentId, String sessionId);
}

package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Student;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface StudentRepository extends MongoRepository<Student, String> {
    Optional<Student> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByAadharNumber(String aadharNumber);
}

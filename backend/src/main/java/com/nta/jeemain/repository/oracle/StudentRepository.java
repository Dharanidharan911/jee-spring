package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, String> {
    Optional<Student> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByAadharNumber(String aadharNumber);
}

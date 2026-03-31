package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface RegistrationRepository extends JpaRepository<Registration, String> {
    
    List<Registration> findByStudent_StudentId(String studentId);
    
    boolean existsByStudent_StudentIdAndSession_SessionId(String studentId, String sessionId);

    // Custom JPQL — finds all student IDs registered for a given exam (for merit list)
    @Query("SELECT DISTINCT r.student.studentId FROM Registration r " +
           "WHERE r.session.exam.examId = :examId")
    List<String> findDistinctStudentIdsByExamId(@Param("examId") String examId);
}

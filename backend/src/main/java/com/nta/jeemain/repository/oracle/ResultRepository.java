package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Result;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface ResultRepository extends JpaRepository<Result, String> {
    
    Optional<Result> findByRegistration_RegId(String regId);
    
    // Find all results for a session, ordered by marks DESC for percentile calculation
    @Query("SELECT r FROM Result r JOIN r.registration reg JOIN reg.session s WHERE s.sessionId = :sessionId ORDER BY r.totalMarks DESC")
    List<Result> findBySessionIdOrderedByMarks(@Param("sessionId") String sessionId);

    // Find all results across sessions for a specific student and exam
    @Query("SELECT r FROM Result r JOIN r.registration reg JOIN reg.student stu JOIN reg.session s WHERE stu.studentId = :studentId AND s.exam.examId = :examId")
    List<Result> findByStudentIdAndExamId(@Param("studentId") String studentId, @Param("examId") String examId);

    // Get all results for an exam across all sessions, ordered by marks DESC for final CRL
    @Query("SELECT r FROM Result r JOIN r.registration reg JOIN reg.session s WHERE s.exam.examId = :examId ORDER BY r.totalMarks DESC")
    List<Result> findByExamIdOrderedByMarks(@Param("examId") String examId);
}
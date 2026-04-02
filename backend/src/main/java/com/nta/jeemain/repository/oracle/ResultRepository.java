package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Result;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import java.util.List;
import java.util.Optional;

public interface ResultRepository extends MongoRepository<Result, String> {

    Optional<Result> findByRegistration_RegId(String regId);

    // Direct sessionId field lookup (top-level field, fast)
    List<Result> findBySessionId(String sessionId);

    // Ranked by marks for a session (used by MeritService)
    @Query(value = "{'registration.session.sessionId': ?0}", sort = "{'totalMarks': -1}")
    List<Result> findBySessionIdOrderedByMarks(String sessionId);

    // All results for a specific student in an exam
    @Query("{'registration.student.studentId': ?0, 'registration.session.exam.examId': ?1}")
    List<Result> findByStudentIdAndExamId(String studentId, String examId);

    // All results for an exam across all sessions ordered by marks DESC (used by MeritService)
    @Query(value = "{'registration.session.exam.examId': ?0}", sort = "{'totalMarks': -1}")
    List<Result> findByExamIdOrderedByMarks(String examId);
}
package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.ExamSession;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamSessionRepository extends MongoRepository<ExamSession, String> {
    List<ExamSession> findByExam_ExamId(String examId);
}

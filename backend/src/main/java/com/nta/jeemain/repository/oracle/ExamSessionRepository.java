package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.ExamSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamSessionRepository extends JpaRepository<ExamSession, String> {
    List<ExamSession> findByExam_ExamId(String examId);
}

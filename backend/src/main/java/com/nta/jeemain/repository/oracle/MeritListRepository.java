package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.MeritList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MeritListRepository extends JpaRepository<MeritList, String> {
    
    Optional<MeritList> findByStudent_StudentIdAndExam_ExamId(String studentId, String examId);
}

package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.MeritList;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import java.util.Optional;

public interface MeritListRepository extends MongoRepository<MeritList, String> {

    @Query("{'student.studentId': ?0, 'exam.examId': ?1}")
    Optional<MeritList> findByStudent_StudentIdAndExam_ExamId(String studentId, String examId);
}

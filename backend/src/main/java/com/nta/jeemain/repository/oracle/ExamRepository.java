package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Exam;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamRepository extends MongoRepository<Exam, String> {
}

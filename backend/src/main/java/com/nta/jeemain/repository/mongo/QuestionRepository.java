package com.nta.jeemain.repository.mongo;

import com.nta.jeemain.document.Question;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface QuestionRepository extends MongoRepository<Question, String> {
    List<Question> findByExamIdAndIsActiveTrue(String examId);
    List<Question> findByIdIn(List<String> ids);
}

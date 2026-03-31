package com.nta.jeemain.document;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.util.List;

@Data
@Document(collection = "questions")
public class Question {
    @Id private String id;

    @Field("exam_id")           private String examId;
                                private String subject;      // Physics|Chemistry|Mathematics
                                private String section;      // SectionA|SectionB
    @Field("question_type")     private String questionType; // MCQ|Numerical
                                private String difficulty;
    @Field("marks_correct")     private int marksCorrect;
    @Field("marks_wrong")       private int marksWrong;
    @Field("question_text")     private String questionText;
    @Field("question_image")    private String questionImage;
    @Field("is_active")         private boolean isActive;
                                private List<Option> options;
    @Field("correct_numerical") private Double correctNumerical;

    @Data
    public static class Option {
        private String label;
        private String text;
        @Field("is_correct")
        private boolean isCorrect; // NEVER send to frontend — always masked to false in API
    }

    public String getCorrectOptionLabel() {
        if (options == null) return null;
        return options.stream()
                .filter(Option::isCorrect)
                .map(Option::getLabel)
                .findFirst()
                .orElse(null);
    }
}

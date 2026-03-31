package com.nta.jeemain.document;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Document(collection = "shifts")
public class Shift {
    @Id private String id;

    @Field("session_id") private String sessionId;
    @Field("shift_date") private String shiftDate;
    @Field("shift_type") private String shiftType;
                         private List<QuestionRef> questions;
    @Field("answer_key") private List<AnswerKey> answerKey;

    @Data
    public static class QuestionRef {
        @Field("question_number") private int questionNumber;
        @Field("question_id")     private String questionId;
    }

    @Data
    public static class AnswerKey {
        @Field("question_id")               private String questionId;
        @Field("correct_option")            private String correctOption;
        @Field("numerical_answer")          private Double numericalAnswer;
        @Field("key_status")                private String keyStatus; // Provisional|Final|Scrapped
        @Field("marks_awarded_if_scrapped") private int marksAwardedIfScrapped;
        @Field("updated_at")                private LocalDateTime updatedAt;
    }
}

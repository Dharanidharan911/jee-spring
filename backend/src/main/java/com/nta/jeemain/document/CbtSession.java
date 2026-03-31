package com.nta.jeemain.document;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@Document(collection = "cbt_sessions")
public class CbtSession {
    @Id private String id;

    @Field("reg_id")            private String regId;       // BRIDGE KEY → Oracle REGISTRATION.reg_id
    @Field("shift_id")          private String shiftId;
    @Field("login_time")        private LocalDateTime loginTime;
    @Field("start_time")        private LocalDateTime startTime;
    @Field("submission_time")   private LocalDateTime submissionTime;
    @Field("submission_status") private String submissionStatus; // Active|Submitted|Terminated
    @Field("ip_address")        private String ipAddress;
    @Field("system_id")         private String systemId;
    @Field("invigilator_id")    private String invigilatorId;
                                private List<Response> responses;
                                private Map<String, SubjectEval> evaluation;

    @Data
    public static class Response {
        @Field("question_id")      private String questionId;
        @Field("selected_option")  private String selectedOption;
        @Field("numerical_answer") private Double numericalAnswer;
        @Field("is_attempted")     private boolean isAttempted;
        @Field("is_marked_review") private boolean isMarkedReview;
        @Field("time_spent_sec")   private int timeSpentSec;
    }

    @Data
    public static class SubjectEval {
        private int correct;
        private int wrong;
        private int unattempted;
        @Field("raw_marks") private double rawMarks;
    }
}

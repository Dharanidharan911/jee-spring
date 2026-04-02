package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;

@Data
@Document(collection = "exam_sessions")
public class ExamSession {
    @Id
    private String sessionId;
    private Exam exam;
    private String sessionName;
    private LocalDate regStartDate;
    private LocalDate regEndDate;
    private LocalDate admitCardDate;
    private LocalDate examStartDate;
    private LocalDate examEndDate;
    private LocalDate resultDate;
    private String status;
}

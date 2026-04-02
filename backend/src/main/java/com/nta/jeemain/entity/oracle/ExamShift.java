package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;

@Data
@Document(collection = "exam_shifts")
public class ExamShift {
    @Id
    private String shiftId;
    private ExamSession session;
    private LocalDate shiftDate;
    private String shiftType;
    private String startTime;
    private String endTime;
    private Integer durationMins;
    private Integer totalQuestions;
    private Integer totalMarks;
}

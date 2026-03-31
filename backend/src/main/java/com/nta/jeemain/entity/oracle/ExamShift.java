package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Data @Entity @Table(name = "EXAM_SHIFT")
public class ExamShift {
    @Id @Column(name = "SHIFT_ID")           private String shiftId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "SESSION_ID")         private ExamSession session;

    @Column(name = "SHIFT_DATE")             private LocalDate shiftDate;
    @Column(name = "SHIFT_TYPE")             private String shiftType;
    @Column(name = "START_TIME")             private String startTime;
    @Column(name = "END_TIME")               private String endTime;
    @Column(name = "DURATION_MINS")          private Integer durationMins;
    @Column(name = "TOTAL_QUESTIONS")        private Integer totalQuestions;
    @Column(name = "TOTAL_MARKS")            private Integer totalMarks;
}

package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Data @Entity @Table(name = "EXAM_SESSION")
public class ExamSession {
    @Id @Column(name = "SESSION_ID")         private String sessionId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "EXAM_ID")            private Exam exam;

    @Column(name = "SESSION_NAME")           private String sessionName;
    @Column(name = "REG_START_DATE")         private LocalDate regStartDate;
    @Column(name = "REG_END_DATE")           private LocalDate regEndDate;
    @Column(name = "ADMIT_CARD_DATE")        private LocalDate admitCardDate;
    @Column(name = "EXAM_START_DATE")        private LocalDate examStartDate;
    @Column(name = "EXAM_END_DATE")          private LocalDate examEndDate;
    @Column(name = "RESULT_DATE")            private LocalDate resultDate;
    @Column(name = "STATUS")                 private String status;
}

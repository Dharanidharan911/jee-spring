package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data @Entity @Table(name = "JEE_ADVANCED_APPLICATION")
public class JeeAdvancedApplication {
    @Id
    @Column(name = "ADV_APP_ID")
    private String advAppId;

    @Column(name = "STUDENT_ID")
    private String studentId;

    @Column(name = "EXAM_ID")
    private String examId;

    @Column(name = "MERIT_ID")
    private String meritId;

    @Column(name = "ATTEMPT_NUMBER")
    private Integer attemptNumber;

    @Column(name = "APPLIED_AT")
    private LocalDateTime appliedAt;

    @Column(name = "STATUS")
    private String status;
}

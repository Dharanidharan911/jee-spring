package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data @Entity @Table(name = "GRIEVANCE")
public class Grievance {
    @Id
    @Column(name = "GRIEVANCE_ID")
    private String grievanceId;

    @Column(name = "STUDENT_ID")
    private String studentId;

    @Column(name = "REG_ID")
    private String regId;

    @Column(name = "CATEGORY")
    private String category;

    @Lob
    @Column(name = "DESCRIPTION")
    private String description;

    @Column(name = "STATUS")
    private String status;

    @Column(name = "SUBMITTED_AT")
    private LocalDateTime submittedAt;

    @Column(name = "RESOLVED_AT")
    private LocalDateTime resolvedAt;

    @Column(name = "RESOLVED_BY")
    private String resolvedBy;

    @Lob
    @Column(name = "RESOLUTION")
    private String resolution;
}

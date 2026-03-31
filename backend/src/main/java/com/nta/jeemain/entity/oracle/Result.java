package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data @Entity @Table(name = "RESULT")
public class Result {
    @Id @Column(name = "RESULT_ID")          private String resultId;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "REG_ID")            private Registration registration;

    @Column(name = "PHYSICS_MARKS")         private Double physicsMarks;
    @Column(name = "CHEMISTRY_MARKS")       private Double chemistryMarks;
    @Column(name = "MATHS_MARKS")           private Double mathsMarks;
    @Column(name = "TOTAL_MARKS")           private Double totalMarks;
    @Column(name = "OVERALL_NTA_SCORE")     private Double overallNtaScore;
    @Column(name = "CRL_RANK")              private Integer crlRank;
    @Column(name = "CATEGORY_RANK")         private Integer categoryRank;
    @Column(name = "PWD_RANK")              private Integer pwdRank;
    @Column(name = "RESULT_STATUS")         private String resultStatus;
    @Column(name = "DECLARED_AT")           private LocalDateTime declaredAt;
}

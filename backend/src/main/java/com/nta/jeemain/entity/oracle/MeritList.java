package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data @Entity @Table(name = "MERIT_LIST")
public class MeritList {
    @Id @Column(name = "MERIT_ID")               private String meritId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "STUDENT_ID")             private Student student;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "EXAM_ID")                private Exam exam;

    @Column(name = "BEST_SESSION_ID")            private String bestSessionId; // Reference to one of the two sessions
    @Column(name = "BEST_REG_ID")                private String bestRegId;
    
    @Column(name = "SESSION1_NTA_SCORE")         private Double session1NtaScore;
    @Column(name = "SESSION2_NTA_SCORE")         private Double session2NtaScore;
    @Column(name = "FINAL_NTA_SCORE")            private Double finalNtaScore;
    @Column(name = "FINAL_RANK")                 private Integer finalRank;
    @Column(name = "CATEGORY_RANK")              private Integer categoryRank;
    @Column(name = "JEE_ADVANCED_ELIGIBLE")      private int jeeAdvancedEligible;
    @Column(name = "GENERATED_AT")               private LocalDateTime generatedAt;
}

package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "merit_list")
public class MeritList {
    @Id
    private String meritId;
    private Student student;
    private Exam exam;
    private String bestSessionId;
    private String bestRegId;
    private Double session1NtaScore;
    private Double session2NtaScore;
    private Double finalNtaScore;
    private Integer finalRank;
    private Integer categoryRank;
    private int jeeAdvancedEligible;
    private LocalDateTime generatedAt;
}

package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "results")
public class Result {
    @Id
    private String resultId;
    private Registration registration;
    private String sessionId;       // for session-based querying
    private String sessionName;     // denormalized for display
    private Double physicsMarks;
    private Double chemistryMarks;
    private Double mathsMarks;
    private Double totalMarks;
    private Double overallNtaScore;
    private Integer crlRank;
    private Integer categoryRank;
    private Integer pwdRank;
    private String resultStatus;
    private LocalDateTime declaredAt;
}

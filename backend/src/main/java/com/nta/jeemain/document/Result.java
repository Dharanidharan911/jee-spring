package com.nta.jeemain.document;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "results")
@CompoundIndex(name = "unique_result", def = "{'candidateId': 1, 'sessionId': 1}", unique = true)
public class Result {
    @Id
    private String id;
    private String candidateId;
    private String sessionId;
    private double rawScore;
    private double percentile;
    private int rank;
    private ResultStatus status; // Enum: Pending, Published

    public enum ResultStatus {
        PENDING, PUBLISHED
    }
}

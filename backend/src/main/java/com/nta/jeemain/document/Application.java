package com.nta.jeemain.document;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "applications")
@CompoundIndex(name = "unique_application", def = "{'candidateId': 1, 'sessionId': 1}", unique = true)
public class Application {
    @Id
    private String id;
    private String candidateId;
    private String sessionId;
    private String rollNumber;
    private String examCenter;
    private LocalDateTime appliedAt;
    private ApplicationStatus status;

    public enum ApplicationStatus {
        PENDING, APPROVED, REJECTED
    }
}

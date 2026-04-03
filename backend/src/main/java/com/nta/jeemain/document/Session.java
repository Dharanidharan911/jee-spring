package com.nta.jeemain.document;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "sessions")
public class Session {
    @Id
    private String id;
    private String sessionName; // e.g., "April 2026"
    private int capacity;
    private LocalDateTime admitCardWindowStart;
    private LocalDateTime admitCardWindowEnd;
    private SessionStatus status; // Enum: Upcoming, Active, Completed

    public enum SessionStatus {
        UPCOMING, ACTIVE, COMPLETED
    }
}

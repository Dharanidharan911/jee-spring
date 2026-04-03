package com.nta.jeemain.document;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "candidates")
public class Candidate {
    @Id
    private String id;
    private String fullName;
    @Indexed(unique = true)
    private String email;
    @Indexed(unique = true)
    private String applicationNumber;
    private String passwordHash;
    private String roles; // e.g., "ROLE_CANDIDATE"
}

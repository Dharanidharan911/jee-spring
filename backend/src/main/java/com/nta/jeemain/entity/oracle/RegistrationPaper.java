package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "registration_papers")
public class RegistrationPaper {
    @Id
    private String paperId;
    private Registration registration;
    private String paperType;
}

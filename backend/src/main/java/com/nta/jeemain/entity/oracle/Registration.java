package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Document(collection = "registrations")
public class Registration {
    @Id
    private String regId;
    private Student student;
    private ExamSession session;
    private LocalDate regDate;
    private String paymentStatus;
    private Double feeAmount;
    private LocalDateTime paymentDate;
    private String paymentTxnId;
    private String regStatus;
}

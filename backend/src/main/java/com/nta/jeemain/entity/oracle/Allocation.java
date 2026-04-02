package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "allocations")
public class Allocation {
    @Id
    private String allocationId;
    private Registration registration;
    private ExamCenter center;
    private ExamShift shift;
    private String seatNumber;
    private String roomNumber;
    private int isConfirmed;
    private LocalDateTime allocatedAt;
}

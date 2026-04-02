package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "exam_centers")
public class ExamCenter {
    @Id
    private String centerId;
    private String centerName;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private Integer capacity;
    private String centerType;
    private int isActive;
}

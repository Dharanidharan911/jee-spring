package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "exams")
public class Exam {
    @Id
    private String examId;
    private String examName;
    private String conductingBody;
    private String examType;
    private String paperType;
    private Integer totalMarks;
    private Integer academicYear;
    private String officialUrl;
}

package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;

@Data @Entity @Table(name = "EXAM")
public class Exam {
    @Id @Column(name = "EXAM_ID")            private String examId;
    @Column(name = "EXAM_NAME")              private String examName;
    @Column(name = "CONDUCTING_BODY")        private String conductingBody;
    @Column(name = "EXAM_TYPE")              private String examType;
    @Column(name = "PAPER_TYPE")             private String paperType;
    @Column(name = "TOTAL_MARKS")            private Integer totalMarks;
    @Column(name = "ACADEMIC_YEAR")          private Integer academicYear;
    @Column(name = "OFFICIAL_URL")           private String officialUrl;
}

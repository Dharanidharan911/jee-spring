package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;

@Data @Entity @Table(name = "STUDENT_SUBJECT_MARKS")
public class StudentSubjectMarks {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "MARKS_ID")
    private Long marksId;

    @Column(name = "STUDENT_ID")
    private String studentId;

    @Column(name = "SUBJECT")
    private String subject;

    @Column(name = "MARKS")
    private Double marks;

    @Column(name = "TOTAL_MARKS")
    private Double totalMarks;

    @Column(name = "GRADE")
    private String grade;
}

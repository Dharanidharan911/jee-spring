package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Document(collection = "students")
public class Student {
    @Id
    private String studentId;
    private String fullName;
    private LocalDate dob;
    private String gender;
    private String category;
    private int isPwd;
    private String nationality;

    @Indexed(unique = true)
    private String email;

    private String phone;

    @Indexed(unique = true)
    private String aadharNumber;

    private String stateOfDomicile;
    private String city;
    private String boardName;
    private Integer passingYear;
    private String class12Rollno;
    private Double totalMarks12;
    private Double pcmPercentage;
    private String passwordHash;
    private LocalDateTime createdAt;
}

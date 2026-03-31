package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data @Entity @Table(name = "STUDENT")
public class Student {
    @Id @Column(name = "STUDENT_ID")          private String studentId;
    @Column(name = "FULL_NAME")               private String fullName;
    @Column(name = "DOB")                     private LocalDate dob;
    @Column(name = "GENDER")                  private String gender;
    @Column(name = "CATEGORY")                private String category;
    @Column(name = "IS_PWD")                  private int isPwd;
    @Column(name = "NATIONALITY")             private String nationality;
    @Column(name = "EMAIL")                   private String email;
    @Column(name = "PHONE")                   private String phone;
    @Column(name = "AADHAR_NUMBER")           private String aadharNumber;
    @Column(name = "STATE_OF_DOMICILE")       private String stateOfDomicile;
    @Column(name = "CITY")                    private String city;
    @Column(name = "BOARD_NAME")              private String boardName;
    @Column(name = "PASSING_YEAR")            private Integer passingYear;
    @Column(name = "CLASS12_ROLLNO")          private String class12Rollno;
    @Column(name = "TOTAL_MARKS_12")          private Double totalMarks12;
    @Column(name = "PCM_PERCENTAGE")          private Double pcmPercentage;
    @Column(name = "PASSWORD_HASH")           private String passwordHash;
    @Column(name = "CREATED_AT")              private LocalDateTime createdAt;
}

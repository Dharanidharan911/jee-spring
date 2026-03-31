package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;

@Data @Entity @Table(name = "EXAM_CENTER")
public class ExamCenter {
    @Id @Column(name = "CENTER_ID")          private String centerId;
    @Column(name = "CENTER_NAME")            private String centerName;
    @Column(name = "ADDRESS")               private String address;
    @Column(name = "CITY")                  private String city;
    @Column(name = "STATE")                 private String state;
    @Column(name = "PINCODE")               private String pincode;
    @Column(name = "CAPACITY")              private Integer capacity;
    @Column(name = "CENTER_TYPE")           private String centerType;
    @Column(name = "IS_ACTIVE")             private int isActive;
}

package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data @Entity @Table(name = "REGISTRATION")
public class Registration {
    @Id @Column(name = "REG_ID")                     private String regId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "STUDENT_ID")                 private Student student;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "SESSION_ID")                 private ExamSession session;

    @Column(name = "REG_DATE")                       private LocalDate regDate;
    @Column(name = "PAYMENT_STATUS")                 private String paymentStatus;
    @Column(name = "FEE_AMOUNT")                     private Double feeAmount;
    @Column(name = "PAYMENT_DATE")                   private LocalDateTime paymentDate;
    @Column(name = "PAYMENT_TXN_ID")                 private String paymentTxnId;
    @Column(name = "REG_STATUS")                     private String regStatus;
}

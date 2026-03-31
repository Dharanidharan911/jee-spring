package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data @Entity @Table(name = "ALLOCATION")
public class Allocation {
    @Id @Column(name = "ALLOCATION_ID")              private String allocationId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "REG_ID")                    private Registration registration;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "CENTER_ID")                 private ExamCenter center;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "SHIFT_ID")                  private ExamShift shift;

    @Column(name = "SEAT_NUMBER")                   private String seatNumber;
    @Column(name = "ROOM_NUMBER")                   private String roomNumber;
    @Column(name = "IS_CONFIRMED")                  private int isConfirmed;
    @Column(name = "ALLOCATED_AT")                  private LocalDateTime allocatedAt;
}

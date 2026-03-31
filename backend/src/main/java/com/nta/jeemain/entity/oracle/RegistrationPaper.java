package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;

@Data @Entity @Table(name = "REGISTRATION_PAPER")
public class RegistrationPaper {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "PAPER_ID")
    private Long paperId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "REG_ID")
    private Registration registration;

    @Column(name = "PAPER_TYPE")
    private String paperType;
}

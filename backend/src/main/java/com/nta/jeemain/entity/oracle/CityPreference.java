package com.nta.jeemain.entity.oracle;

import jakarta.persistence.*;
import lombok.Data;

@Data @Entity @Table(name = "CITY_PREFERENCE")
public class CityPreference {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "PREFERENCE_ID")
    private Long preferenceId;

    @Column(name = "REG_ID")
    private String regId;

    @Column(name = "PREFERENCE_NO")
    private Integer preferenceNo;

    @Column(name = "CITY_NAME")
    private String cityName;
}

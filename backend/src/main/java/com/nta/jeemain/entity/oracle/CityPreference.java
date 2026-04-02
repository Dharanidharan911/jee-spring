package com.nta.jeemain.entity.oracle;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "city_preferences")
public class CityPreference {
    @Id
    private String preferenceId;
    private String regId;
    private Integer preferenceNo;
    private String cityName;
}

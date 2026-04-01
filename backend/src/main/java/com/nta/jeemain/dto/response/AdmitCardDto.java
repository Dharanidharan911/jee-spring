package com.nta.jeemain.dto.response;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;

@Data
@Builder
public class AdmitCardDto {
    private String regId;
    private String fullName;
    private String studentId;
    private LocalDate dob;
    private String gender;
    private String category;
    private String phone;
    private String email;
    
    private String examName;
    private String sessionName;
    private LocalDate shiftDate;
    private String shiftType;
    private String startTime;
    private String endTime;
    
    private String centerName;
    private String centerAddress;
    private String centerCity;
    private String seatNumber;
}

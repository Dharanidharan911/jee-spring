package com.nta.jeemain.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {
    private String token;
    private String type = "Bearer";
    private String studentId;
    private String email;
    private String fullName;

    public AuthResponse(String token, String studentId, String email, String fullName) {
        this.token = token;
        this.studentId = studentId;
        this.email = email;
        this.fullName = fullName;
    }
}

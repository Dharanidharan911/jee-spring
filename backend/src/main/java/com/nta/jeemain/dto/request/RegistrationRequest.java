package com.nta.jeemain.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.util.List;

@Data
public class RegistrationRequest {
    @NotBlank
    private String sessionId;

    @NotEmpty
    private List<String> paperTypes; // e.g. ["Paper1", "Paper2A"]
}

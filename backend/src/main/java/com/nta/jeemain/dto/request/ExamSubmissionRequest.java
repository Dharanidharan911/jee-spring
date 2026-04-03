package com.nta.jeemain.dto.request;

import lombok.Data;
import jakarta.validation.constraints.*;

@Data
public class ExamSubmissionRequest {
    @NotBlank(message = "Session ID is required")
    private String sessionId;
    @Min(value = 0, message = "Raw score cannot be negative")
    private double rawScore;
}

package com.nta.jeemain.dto.request;

import com.nta.jeemain.document.Session;
import lombok.Data;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

@Data
public class SessionRequest {
    @NotBlank(message = "Session name is required")
    private String sessionName;
    @Min(value = 1, message = "Capacity must be at least 1")
    private int capacity;
    @NotNull(message = "Admit card window start is required")
    private LocalDateTime admitCardWindowStart;
    @NotNull(message = "Admit card window end is required")
    private LocalDateTime admitCardWindowEnd;
    @NotNull(message = "Status is required")
    private Session.SessionStatus status;
}

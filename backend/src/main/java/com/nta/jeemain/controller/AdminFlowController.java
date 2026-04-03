package com.nta.jeemain.controller;

import com.nta.jeemain.document.Application;
import com.nta.jeemain.document.Candidate;
import com.nta.jeemain.document.Session;
import com.nta.jeemain.dto.request.CandidateRegistrationRequest;
import com.nta.jeemain.dto.request.SessionRequest;
import com.nta.jeemain.service.AdminFlowService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin/flow")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminFlowController {

    private final AdminFlowService adminFlowService;

    @PostMapping("/candidates/register")
    public ResponseEntity<Candidate> registerCandidate(@Valid @RequestBody CandidateRegistrationRequest request) {
        return ResponseEntity.ok(adminFlowService.registerCandidate(request));
    }

    @PostMapping("/sessions")
    public ResponseEntity<Session> createSession(@Valid @RequestBody SessionRequest request) {
        return ResponseEntity.ok(adminFlowService.createSession(request));
    }

    @GetMapping("/sessions")
    public ResponseEntity<List<Session>> getAllSessions() {
        return ResponseEntity.ok(adminFlowService.getAllSessions());
    }

    @PostMapping("/applications/{applicationId}/approve")
    public ResponseEntity<Application> approveApplication(@PathVariable String applicationId) {
        return ResponseEntity.ok(adminFlowService.approveApplication(applicationId));
    }

    @GetMapping("/sessions/{sessionId}/applications")
    public ResponseEntity<List<Application>> getApplicationsBySession(@PathVariable String sessionId) {
        return ResponseEntity.ok(adminFlowService.getApplicationsBySession(sessionId));
    }
}

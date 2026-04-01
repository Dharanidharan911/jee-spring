package com.nta.jeemain.controller;

import com.nta.jeemain.service.EvaluationService;
import com.nta.jeemain.service.MeritService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

// @RestController — disabled until Oracle is available
@RequestMapping("/api/admin")
public class AdminController {

    private final EvaluationService evaluationService;
    private final MeritService meritService;

    public AdminController(EvaluationService evaluationService, MeritService meritService) {
        this.evaluationService = evaluationService;
        this.meritService = meritService;
    }

    @PostMapping("/evaluate/{regId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> evaluateCandidate(@PathVariable String regId) {
        return ResponseEntity.ok(evaluationService.evaluateSubmission(regId));
    }

    @PostMapping("/generate-percentiles/{sessionId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> generatePercentiles(@PathVariable String sessionId) {
        meritService.generateSessionPercentiles(sessionId);
        return ResponseEntity.ok("Percentiles generated for session: " + sessionId);
    }

    @PostMapping("/generate-merit-list/{examId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> generateMeritList(@PathVariable String examId) {
        meritService.generateFinalMeritList(examId);
        return ResponseEntity.ok("Final Merit List generated for exam: " + examId);
    }
}

package com.nta.jeemain.controller;

import com.nta.jeemain.document.Application;
import com.nta.jeemain.document.Candidate;
import com.nta.jeemain.document.Result;
import com.nta.jeemain.document.Session;
import com.nta.jeemain.dto.request.ExamSubmissionRequest;
import com.nta.jeemain.repository.mongo.JeeCandidateRepository;
import com.nta.jeemain.service.CandidateFlowService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/candidate/flow")
@RequiredArgsConstructor
public class CandidateFlowController {

    private final CandidateFlowService candidateFlowService;
    private final JeeCandidateRepository candidateRepository;

    private Candidate getAuthenticatedCandidate(UserDetails userDetails) {
        return candidateRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Candidate profile not found"));
    }

    @GetMapping("/sessions/available")
    public ResponseEntity<List<Session>> getAvailableSessions() {
        return ResponseEntity.ok(candidateFlowService.getAvailableSessions());
    }

    @PostMapping("/apply/{sessionId}")
    public ResponseEntity<Application> applyForSession(
            @PathVariable String sessionId,
            @AuthenticationPrincipal UserDetails userDetails) {
        Candidate candidate = getAuthenticatedCandidate(userDetails);
        return ResponseEntity.ok(candidateFlowService.applyForSession(candidate.getId(), sessionId));
    }

    @GetMapping("/admit-card/{sessionId}")
    public ResponseEntity<Application> getAdmitCard(
            @PathVariable String sessionId,
            @AuthenticationPrincipal UserDetails userDetails) {
        Candidate candidate = getAuthenticatedCandidate(userDetails);
        return ResponseEntity.ok(candidateFlowService.getAdmitCard(candidate.getId(), sessionId));
    }

    @PostMapping("/exam/submit")
    @PreAuthorize("hasRole('CANDIDATE')")
    public ResponseEntity<Result> submitExam(
            @Valid @RequestBody ExamSubmissionRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        Candidate candidate = getAuthenticatedCandidate(userDetails);
        return ResponseEntity.ok(candidateFlowService.submitExam(candidate.getId(), request.getSessionId(), request.getRawScore()));
    }

    @GetMapping("/results/{sessionId}")
    public ResponseEntity<?> getMyResult(
            @PathVariable String sessionId,
            @AuthenticationPrincipal UserDetails userDetails) {
        Candidate candidate = getAuthenticatedCandidate(userDetails);
        return candidateFlowService.getMyResult(candidate.getId(), sessionId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/results/my")
    public ResponseEntity<List<Result>> getMyResults(@AuthenticationPrincipal UserDetails userDetails) {
        Candidate candidate = getAuthenticatedCandidate(userDetails);
        return ResponseEntity.ok(candidateFlowService.getMyResults(candidate.getId()));
    }
}

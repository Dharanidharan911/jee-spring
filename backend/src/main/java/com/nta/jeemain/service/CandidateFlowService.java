package com.nta.jeemain.service;

import com.nta.jeemain.document.Application;
import com.nta.jeemain.document.Result;
import com.nta.jeemain.document.Session;
import com.nta.jeemain.repository.mongo.JeeApplicationRepository;
import com.nta.jeemain.repository.mongo.JeeResultRepository;
import com.nta.jeemain.repository.mongo.JeeSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CandidateFlowService {

    private final JeeSessionRepository sessionRepository;
    private final JeeApplicationRepository applicationRepository;
    private final JeeResultRepository resultRepository;

    public List<Session> getAvailableSessions() {
        return sessionRepository.findByStatus(Session.SessionStatus.ACTIVE);
    }

    public Application applyForSession(String candidateId, String sessionId) {
        // Check if already applied
        if (applicationRepository.findByCandidateIdAndSessionId(candidateId, sessionId).isPresent()) {
            throw new RuntimeException("Already applied for this session");
        }

        Application application = new Application();
        application.setCandidateId(candidateId);
        application.setSessionId(sessionId);
        application.setAppliedAt(LocalDateTime.now());
        application.setStatus(Application.ApplicationStatus.PENDING);

        return applicationRepository.save(application);
    }

    public Application getAdmitCard(String candidateId, String sessionId) {
        Application application = applicationRepository.findByCandidateIdAndSessionId(candidateId, sessionId)
                .orElseThrow(() -> new RuntimeException("No application found for this session"));

        if (application.getStatus() != Application.ApplicationStatus.APPROVED) {
            throw new RuntimeException("Admit card not generated yet. Contact Admin.");
        }

        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        LocalDateTime now = LocalDateTime.now();
        if (now.isBefore(session.getAdmitCardWindowStart()) || now.isAfter(session.getAdmitCardWindowEnd())) {
            throw new RuntimeException("Admit card download window is currently closed.");
        }

        return application;
    }

    public Result submitExam(String candidateId, String sessionId, double rawScore) {
        // Validate single attempt
        if (resultRepository.findByCandidateIdAndSessionId(candidateId, sessionId).isPresent()) {
            throw new RuntimeException("Exam already submitted for this session.");
        }

        Result result = new Result();
        result.setCandidateId(candidateId);
        result.setSessionId(sessionId);
        result.setRawScore(rawScore);
        result.setStatus(Result.ResultStatus.PENDING);
        resultRepository.save(result);

        // Check if we have 3 or more submissions in this session
        long count = resultRepository.countBySessionId(sessionId);
        if (count >= 3) {
            calculateAndPublishResults(sessionId);
        }

        return result;
    }

    private void calculateAndPublishResults(String sessionId) {
        List<Result> results = resultRepository.findBySessionId(sessionId);
        int total = results.size();

        // Calculate percentiles
        for (Result r : results) {
            double countEqualOrLess = results.stream()
                    .filter(other -> other.getRawScore() <= r.getRawScore())
                    .count();
            
            double percentile = (countEqualOrLess / total) * 100.0;
            r.setPercentile(percentile);
            r.setStatus(Result.ResultStatus.PUBLISHED);
        }

        // Calculate Ranks (based on RawScore descending)
        List<Result> sorted = results.stream()
                .sorted(Comparator.comparingDouble(Result::getRawScore).reversed())
                .collect(Collectors.toList());

        for (int i = 0; i < sorted.size(); i++) {
            sorted.get(i).setRank(i + 1);
        }

        resultRepository.saveAll(results);
    }

    public Optional<Result> getMyResult(String candidateId, String sessionId) {
        return resultRepository.findByCandidateIdAndSessionId(candidateId, sessionId);
    }
    
    public List<Result> getMyResults(String candidateId) {
        // This is a simplified version, ideally ResultRepository would have findByCandidateId
        return resultRepository.findAll().stream()
                .filter(r -> r.getCandidateId().equals(candidateId))
                .collect(Collectors.toList());
    }
}

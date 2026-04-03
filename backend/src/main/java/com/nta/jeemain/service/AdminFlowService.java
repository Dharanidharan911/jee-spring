package com.nta.jeemain.service;

import com.nta.jeemain.document.Application;
import com.nta.jeemain.document.Candidate;
import com.nta.jeemain.document.Session;
import com.nta.jeemain.dto.request.CandidateRegistrationRequest;
import com.nta.jeemain.dto.request.SessionRequest;
import com.nta.jeemain.repository.mongo.JeeApplicationRepository;
import com.nta.jeemain.repository.mongo.JeeCandidateRepository;
import com.nta.jeemain.repository.mongo.JeeSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AdminFlowService {

    private final JeeCandidateRepository candidateRepository;
    private final JeeSessionRepository sessionRepository;
    private final JeeApplicationRepository applicationRepository;
    private final PasswordEncoder passwordEncoder;

    public Candidate registerCandidate(CandidateRegistrationRequest request) {
        if (candidateRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        Candidate candidate = new Candidate();
        candidate.setFullName(request.getFullName());
        candidate.setEmail(request.getEmail());
        candidate.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        
        // Generate unique Application Number
        String appNum = "26" + String.format("%07d", System.currentTimeMillis() % 10000000);
        candidate.setApplicationNumber(appNum);
        candidate.setRoles("ROLE_CANDIDATE");

        return candidateRepository.save(candidate);
    }

    public Session createSession(SessionRequest request) {
        Session session = new Session();
        session.setSessionName(request.getSessionName());
        session.setCapacity(request.getCapacity());
        session.setAdmitCardWindowStart(request.getAdmitCardWindowStart());
        session.setAdmitCardWindowEnd(request.getAdmitCardWindowEnd());
        session.setStatus(request.getStatus());
        return sessionRepository.save(session);
    }

    public List<Session> getAllSessions() {
        return sessionRepository.findAll();
    }

    public Application approveApplication(String applicationId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        if (application.getStatus() == Application.ApplicationStatus.APPROVED) {
            return application;
        }

        // Generate Roll Number: ROLL + SessionID prefix + Short UUID
        String rollNumber = "R" + application.getSessionId().substring(0, 4).toUpperCase() + 
                            UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        
        // Assign a mock Exam Center
        String[] centers = {"NTA Test Center, New Delhi", "Global IT Park, Bangalore", "IIT Bombay Zone, Mumbai", "Technical Campus, Chennai"};
        String center = centers[(int) (Math.random() * centers.length)];

        application.setRollNumber(rollNumber);
        application.setExamCenter(center);
        application.setStatus(Application.ApplicationStatus.APPROVED);

        return applicationRepository.save(application);
    }

    public List<Application> getApplicationsBySession(String sessionId) {
        return applicationRepository.findBySessionId(sessionId);
    }
}

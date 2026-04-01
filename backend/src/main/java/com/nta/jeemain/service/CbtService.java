package com.nta.jeemain.service;

import com.nta.jeemain.document.CbtSession;
import com.nta.jeemain.document.Question;
import com.nta.jeemain.entity.oracle.Registration;
import com.nta.jeemain.repository.mongo.CbtSessionRepository;
import com.nta.jeemain.repository.mongo.QuestionRepository;
import com.nta.jeemain.repository.oracle.RegistrationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class CbtService {

    private final CbtSessionRepository cbtSessionRepository;
    private final QuestionRepository questionRepository;
    private final RegistrationRepository registrationRepository;
    private final EvaluationService evaluationService;

    /**
     * Initializes or retrieves a CBT session for a candidate.
     */
    public CbtSession getOrStartSession(String regId) {
        return cbtSessionRepository.findByRegId(regId)
                .orElseGet(() -> {
                    Registration reg = registrationRepository.findById(regId)
                            .orElseThrow(() -> new RuntimeException("Registration not found: " + regId));
                    
                    CbtSession session = new CbtSession();
                    session.setRegId(regId);
                    session.setLoginTime(LocalDateTime.now());
                    session.setSubmissionStatus("Active");
                    session.setResponses(new ArrayList<>());
                    
                    return cbtSessionRepository.save(session);
                });
    }

    /**
     * Fetches all questions for the exam associated with the registration.
     */
    public List<Question> getQuestionsForRegistration(String regId) {
        Registration reg = registrationRepository.findById(regId)
                .orElseThrow(() -> new RuntimeException("Registration not found: " + regId));
        
        // In a real system, we'd filter by PaperType and Session. 
        // For simplicity, we fetch all active questions for the exam.
        return questionRepository.findByExamIdAndIsActiveTrue(reg.getSession().getExam().getExamId());
    }

    /**
     * Updates a single response in the CBT session.
     */
    public CbtSession updateResponse(String regId, CbtSession.Response responseUpdate) {
        CbtSession session = cbtSessionRepository.findByRegId(regId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        if ("Submitted".equals(session.getSubmissionStatus())) {
            throw new RuntimeException("Cannot update a submitted exam");
        }

        List<CbtSession.Response> responses = session.getResponses();
        Optional<CbtSession.Response> existing = responses.stream()
                .filter(r -> r.getQuestionId().equals(responseUpdate.getQuestionId()))
                .findFirst();

        if (existing.isPresent()) {
            CbtSession.Response r = existing.get();
            r.setSelectedOption(responseUpdate.getSelectedOption());
            r.setNumericalAnswer(responseUpdate.getNumericalAnswer());
            r.setAttempted(responseUpdate.isAttempted());
            r.setMarkedReview(responseUpdate.isMarkedReview());
        } else {
            responses.add(responseUpdate);
        }

        return cbtSessionRepository.save(session);
    }

    /**
     * Finalizes the exam and triggers evaluation.
     */
    @Transactional
    public void submitExam(String regId) {
        CbtSession session = cbtSessionRepository.findByRegId(regId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        if ("Submitted".equals(session.getSubmissionStatus())) {
            return;
        }

        session.setSubmissionStatus("Submitted");
        session.setSubmissionTime(LocalDateTime.now());
        cbtSessionRepository.save(session);

        // Trigger Evaluation (Oracle Result calculation)
        evaluationService.evaluateSubmission(regId);
    }
}

package com.nta.jeemain.service;

import com.nta.jeemain.document.CbtSession;
import com.nta.jeemain.document.Question;
import com.nta.jeemain.entity.oracle.ExamSession;
import com.nta.jeemain.entity.oracle.Registration;
import com.nta.jeemain.entity.oracle.Result;
import com.nta.jeemain.repository.mongo.CbtSessionRepository;
import com.nta.jeemain.repository.mongo.QuestionRepository;
import com.nta.jeemain.repository.oracle.ExamSessionRepository;
import com.nta.jeemain.repository.oracle.RegistrationRepository;
import com.nta.jeemain.repository.oracle.ResultRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class EvaluationService {

    private final CbtSessionRepository cbtSessionRepository;
    private final QuestionRepository questionRepository;
    private final ResultRepository resultRepository;
    private final RegistrationRepository registrationRepository;
    private final ExamSessionRepository examSessionRepository;

    public Result evaluateSubmission(String regId) {
        log.info("Starting evaluation for registration ID: {}", regId);
        
        CbtSession session = cbtSessionRepository.findByRegId(regId)
                .orElseThrow(() -> new RuntimeException("CBT Session not found for registration: " + regId));

        Registration registration = registrationRepository.findById(regId)
                .orElseThrow(() -> new RuntimeException("Registration not found: " + regId));

        double physicsMarks = 0;
        double chemistryMarks = 0;
        double mathsMarks = 0;

        for (CbtSession.Response response : session.getResponses()) {
            if (!response.isAttempted()) continue;

            Question question = questionRepository.findById(response.getQuestionId())
                    .orElseThrow(() -> new RuntimeException("Question not found: " + response.getQuestionId()));

            double marks = 0;
            boolean isCorrect = false;

            if ("MCQ".equals(question.getQuestionType())) {
                String correctLabel = question.getCorrectOptionLabel();
                if (correctLabel != null && correctLabel.equals(response.getSelectedOption())) {
                    marks = question.getMarksCorrect();
                    isCorrect = true;
                } else {
                    marks = question.getMarksWrong();
                }
            } else if ("Numerical".equals(question.getQuestionType())) {
                if (question.getCorrectNumerical() != null && question.getCorrectNumerical().equals(response.getNumericalAnswer())) {
                    marks = question.getMarksCorrect();
                    isCorrect = true;
                } else {
                    marks = question.getMarksWrong();
                }
            }

            switch (question.getSubject()) {
                case "Physics" -> physicsMarks += marks;
                case "Chemistry" -> chemistryMarks += marks;
                case "Maths" -> mathsMarks += marks;
            }
        }

        double totalMarks = physicsMarks + chemistryMarks + mathsMarks;

        // Resolve session info for display
        String sessionId = null;
        String sessionName = null;
        if (registration.getSession() != null && registration.getSession().getSessionId() != null) {
            sessionId = registration.getSession().getSessionId();
            ExamSession fullSession = examSessionRepository.findById(sessionId).orElse(null);
            if (fullSession != null) sessionName = fullSession.getSessionName();
        }

        Result result = resultRepository.findByRegistration_RegId(regId)
                .orElse(new Result());
        
        if (result.getResultId() == null) {
            result.setResultId("RES" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            result.setRegistration(registration);
        }

        result.setSessionId(sessionId);
        result.setSessionName(sessionName);
        result.setPhysicsMarks(physicsMarks);
        result.setChemistryMarks(chemistryMarks);
        result.setMathsMarks(mathsMarks);
        result.setTotalMarks(totalMarks);
        result.setResultStatus("Evaluated");
        result.setDeclaredAt(LocalDateTime.now());

        return resultRepository.save(result);
    }
}

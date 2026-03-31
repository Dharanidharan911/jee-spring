package com.nta.jeemain.service;

import com.nta.jeemain.entity.oracle.ExamSession;
import com.nta.jeemain.entity.oracle.Registration;
import com.nta.jeemain.entity.oracle.RegistrationPaper;
import com.nta.jeemain.entity.oracle.Student;
import com.nta.jeemain.repository.oracle.ExamSessionRepository;
import com.nta.jeemain.repository.oracle.RegistrationPaperRepository;
import com.nta.jeemain.repository.oracle.RegistrationRepository;
import com.nta.jeemain.repository.oracle.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final RegistrationPaperRepository registrationPaperRepository;
    private final ExamSessionRepository examSessionRepository;
    private final StudentRepository studentRepository;

    @Transactional
    public Registration registerForSession(String studentId, String sessionId, List<String> paperTypes) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        ExamSession session = examSessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        // Validate deadline
        if (LocalDate.now().isAfter(session.getRegEndDate())) {
            throw new RuntimeException("Registration deadline has passed for this session");
        }

        // Prevent duplicate registration
        if (registrationRepository.existsByStudent_StudentIdAndSession_SessionId(studentId, sessionId)) {
            throw new RuntimeException("Student is already registered for this session");
        }

        // Create registration
        Registration registration = new Registration();
        registration.setRegId("REG" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        registration.setStudent(student);
        registration.setSession(session);
        registration.setRegDate(LocalDate.now());
        registration.setRegStatus("Initiated");
        registration.setPaymentStatus("Pending");
        
        // Basic fee calculation logic
        double fee = paperTypes.size() * 500.0; // dummy logic
        registration.setFeeAmount(fee);

        Registration savedReg = registrationRepository.save(registration);

        // Save papers
        for (String type : paperTypes) {
            RegistrationPaper paper = new RegistrationPaper();
            paper.setRegistration(savedReg);
            paper.setPaperType(type);
            registrationPaperRepository.save(paper);
        }

        return savedReg;
    }
}

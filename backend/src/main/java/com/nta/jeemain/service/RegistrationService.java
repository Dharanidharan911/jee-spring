package com.nta.jeemain.service;

import com.nta.jeemain.dto.request.RegistrationRequest;
import com.nta.jeemain.entity.oracle.CityPreference;
import com.nta.jeemain.entity.oracle.ExamSession;
import com.nta.jeemain.entity.oracle.Registration;
import com.nta.jeemain.entity.oracle.RegistrationPaper;
import com.nta.jeemain.entity.oracle.Student;
import com.nta.jeemain.repository.oracle.CityPreferenceRepository;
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
    private final CityPreferenceRepository cityPreferenceRepository;

    @Transactional
    public Registration registerForSession(String studentId, RegistrationRequest request) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        ExamSession session = examSessionRepository.findById(request.getSessionId())
                .orElseThrow(() -> new RuntimeException("Session not found"));

        // Update Student's Academic Profile
        student.setBoardName(request.getBoardName());
        student.setPassingYear(request.getPassingYear());
        student.setClass12Rollno(request.getClass12Rollno());
        student.setTotalMarks12(request.getTotalMarks12());
        student.setPcmPercentage(request.getPcmPercentage());
        studentRepository.save(student);

        // Validate deadline
        if (LocalDate.now().isAfter(session.getRegEndDate())) {
            throw new RuntimeException("Registration deadline has passed for this session");
        }

        // Prevent duplicate registration
        if (registrationRepository.existsByStudent_StudentIdAndSession_SessionId(studentId, request.getSessionId())) {
            throw new RuntimeException("Student is already registered for this session");
        }

        // Create registration
        Registration registration = new Registration();
        registration.setRegId("REG" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        registration.setStudent(student);
        registration.setSession(session);
        registration.setRegDate(LocalDate.now());
        registration.setRegStatus("Confirmed"); // Bypassed for Prototype
        registration.setPaymentStatus("Paid");  // Bypassed for Prototype
        
        // Basic fee calculation logic
        double fee = request.getPaperTypes().size() * 500.0;
        registration.setFeeAmount(fee);

        Registration savedReg = registrationRepository.save(registration);

        // Save papers
        for (String type : request.getPaperTypes()) {
            RegistrationPaper paper = new RegistrationPaper();
            paper.setRegistration(savedReg);
            paper.setPaperType(type);
            registrationPaperRepository.save(paper);
        }

        // Save City Preferences
        if (request.getCityPreferences() != null) {
            for (int i = 0; i < request.getCityPreferences().size(); i++) {
                CityPreference pref = new CityPreference();
                pref.setRegId(savedReg.getRegId());
                pref.setPreferenceNo(i + 1);
                pref.setCityName(request.getCityPreferences().get(i));
                cityPreferenceRepository.save(pref);
            }
        }

        return savedReg;
    }
}

package com.nta.jeemain.controller;

import com.nta.jeemain.dto.request.RegistrationRequest;
import com.nta.jeemain.entity.oracle.Registration;
import com.nta.jeemain.entity.oracle.Student;
import com.nta.jeemain.repository.oracle.AllocationRepository;
import com.nta.jeemain.repository.oracle.ExamCenterRepository;
import com.nta.jeemain.repository.oracle.ExamRepository;
import com.nta.jeemain.repository.oracle.ExamSessionRepository;
import com.nta.jeemain.repository.oracle.ExamShiftRepository;
import com.nta.jeemain.repository.oracle.RegistrationRepository;
import com.nta.jeemain.repository.oracle.StudentRepository;
import com.nta.jeemain.service.RegistrationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@RequiredArgsConstructor
public class RegistrationController {

    private final RegistrationService registrationService;
    private final RegistrationRepository registrationRepository;
    private final StudentRepository studentRepository;
    private final AllocationRepository allocationRepository;
    private final ExamShiftRepository shiftRepository;
    private final ExamCenterRepository centerRepository;
    private final ExamSessionRepository sessionRepository;
    private final ExamRepository examRepository;

    @PostMapping("/apply")
    public ResponseEntity<?> applyForExam(
            @Valid @RequestBody RegistrationRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            Student student = studentRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("Student not found"));

            Registration registration = registrationService.registerForSession(
                    student.getStudentId(),
                    request);

            return ResponseEntity.ok(registration);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/my")
    public ResponseEntity<List<Registration>> getMyRegistrations(@AuthenticationPrincipal UserDetails userDetails) {
        Student student = studentRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return ResponseEntity.ok(registrationRepository.findByStudent_StudentId(student.getStudentId()));
    }

    @GetMapping("/{regId}/admit-card")
    public ResponseEntity<?> getAdmitCard(@PathVariable String regId, @AuthenticationPrincipal UserDetails userDetails) {
        Student student = studentRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Registration reg = registrationRepository.findById(regId)
                .orElseThrow(() -> new RuntimeException("Registration not found"));

        if (!reg.getStudent().getStudentId().equals(student.getStudentId())) {
            return ResponseEntity.status(403).body("Unauthorized access to admit card");
        }

        com.nta.jeemain.entity.oracle.Allocation allocation = allocationRepository.findByRegistration_RegId(regId)
                .orElseThrow(() -> new RuntimeException("Admit card not generated yet. Allocation is pending."));

        // Look up full objects for complete data
        com.nta.jeemain.entity.oracle.ExamShift shift = allocation.getShift().getShiftId() != null
                ? shiftRepository.findById(allocation.getShift().getShiftId()).orElse(allocation.getShift())
                : allocation.getShift();

        com.nta.jeemain.entity.oracle.ExamCenter center = allocation.getCenter().getCenterId() != null
                ? centerRepository.findById(allocation.getCenter().getCenterId()).orElse(allocation.getCenter())
                : allocation.getCenter();

        com.nta.jeemain.entity.oracle.ExamSession session = reg.getSession().getSessionId() != null
                ? sessionRepository.findById(reg.getSession().getSessionId()).orElse(reg.getSession())
                : reg.getSession();

        String examName = null;
        if (session != null && session.getExam() != null && session.getExam().getExamId() != null) {
            examName = examRepository.findById(session.getExam().getExamId())
                    .map(e -> e.getExamName()).orElse(session.getExam().getExamName());
        }

        com.nta.jeemain.dto.response.AdmitCardDto dto = com.nta.jeemain.dto.response.AdmitCardDto.builder()
                .regId(reg.getRegId())
                .fullName(student.getFullName())
                .studentId(student.getStudentId())
                .dob(student.getDob())
                .gender(student.getGender())
                .category(student.getCategory())
                .phone(student.getPhone())
                .email(student.getEmail())
                .examName(examName)
                .sessionName(session != null ? session.getSessionName() : null)
                .shiftDate(shift != null ? shift.getShiftDate() : null)
                .shiftType(shift != null ? shift.getShiftType() : null)
                .startTime(shift != null ? shift.getStartTime() : null)
                .endTime(shift != null ? shift.getEndTime() : null)
                .centerName(center != null ? center.getCenterName() : null)
                .centerAddress(center != null ? center.getAddress() : null)
                .centerCity(center != null ? center.getCity() : null)
                .seatNumber(allocation.getSeatNumber())
                .build();

        return ResponseEntity.ok(dto);
    }
}


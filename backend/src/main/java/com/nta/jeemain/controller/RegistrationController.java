package com.nta.jeemain.controller;

import com.nta.jeemain.dto.request.RegistrationRequest;
import com.nta.jeemain.entity.oracle.Registration;
import com.nta.jeemain.entity.oracle.Student;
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
    private final com.nta.jeemain.repository.oracle.AllocationRepository allocationRepository;

    @PostMapping("/apply")
    public ResponseEntity<?> applyForExam(
            @Valid @RequestBody RegistrationRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        Student student = studentRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Registration registration = registrationService.registerForSession(
                student.getStudentId(),
                request.getSessionId(),
                request.getPaperTypes());

        return ResponseEntity.ok(registration);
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
                .orElseThrow(() -> new RuntimeException("Admit card not generated yet (Allocation pending)"));

        com.nta.jeemain.dto.response.AdmitCardDto dto = com.nta.jeemain.dto.response.AdmitCardDto.builder()
                .regId(reg.getRegId())
                .fullName(student.getFullName())
                .studentId(student.getStudentId())
                .dob(student.getDob())
                .gender(student.getGender())
                .category(student.getCategory())
                .phone(student.getPhone())
                .email(student.getEmail())
                .examName(reg.getSession().getExam().getExamName())
                .sessionName(reg.getSession().getSessionName())
                .shiftDate(allocation.getShift().getShiftDate())
                .shiftType(allocation.getShift().getShiftType())
                .startTime(allocation.getShift().getStartTime())
                .endTime(allocation.getShift().getEndTime())
                .centerName(allocation.getCenter().getCenterName())
                .centerAddress(allocation.getCenter().getAddress())
                .centerCity(allocation.getCenter().getCity())
                .seatNumber(allocation.getSeatNumber())
                .build();

        return ResponseEntity.ok(dto);
    }
}


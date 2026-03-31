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
}

package com.nta.jeemain.controller;

import com.nta.jeemain.dto.ApiResponse;
import com.nta.jeemain.entity.oracle.Result;
import com.nta.jeemain.entity.oracle.Student;
import com.nta.jeemain.repository.oracle.RegistrationRepository;
import com.nta.jeemain.repository.oracle.ResultRepository;
import com.nta.jeemain.repository.oracle.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

// @RestController — disabled until Oracle is available
@RequestMapping("/api/results")
@RequiredArgsConstructor
public class ResultController {

    private final ResultRepository resultRepository;
    private final StudentRepository studentRepository;
    private final RegistrationRepository registrationRepository;

    private Student getAuthenticatedStudent(UserDetails userDetails) {
        return studentRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    private void verifyOwnership(String regId, Student student) {
        registrationRepository.findById(regId)
                .filter(r -> r.getStudent().getStudentId().equals(student.getStudentId()))
                .orElseThrow(() -> new RuntimeException("Unauthorized: No access to this result"));
    }

    @GetMapping("/{regId}")
    public ResponseEntity<ApiResponse<Result>> getResult(
            @PathVariable String regId,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        Student student = getAuthenticatedStudent(userDetails);
        verifyOwnership(regId, student);

        Result result = resultRepository.findByRegistration_RegId(regId)
                .orElseThrow(() -> new RuntimeException("Result not found or not yet declared"));

        return ResponseEntity.ok(ApiResponse.ok(result));
    }
}

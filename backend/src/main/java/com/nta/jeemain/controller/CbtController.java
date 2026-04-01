package com.nta.jeemain.controller;

import com.nta.jeemain.document.CbtSession;
import com.nta.jeemain.document.Question;
import com.nta.jeemain.dto.ApiResponse;
import com.nta.jeemain.entity.oracle.Student;
import com.nta.jeemain.repository.oracle.RegistrationRepository;
import com.nta.jeemain.repository.oracle.StudentRepository;
import com.nta.jeemain.service.CbtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

// @RestController — disabled until Oracle is available
@RequestMapping("/api/cbt")
@RequiredArgsConstructor
public class CbtController {

    private final CbtService cbtService;
    private final StudentRepository studentRepository;
    private final RegistrationRepository registrationRepository;

    private Student getAuthenticatedStudent(UserDetails userDetails) {
        return studentRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    private void verifyOwnership(String regId, Student student) {
        registrationRepository.findById(regId)
                .filter(r -> r.getStudent().getStudentId().equals(student.getStudentId()))
                .orElseThrow(() -> new RuntimeException("Unauthorized: This registration does not belong to you"));
    }

    @GetMapping("/{regId}/questions")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getExamQuestions(
            @PathVariable String regId,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        Student student = getAuthenticatedStudent(userDetails);
        verifyOwnership(regId, student);

        CbtSession session = cbtService.getOrStartSession(regId);
        List<Question> questions = cbtService.getQuestionsForRegistration(regId);

        Map<String, Object> data = new HashMap<>();
        data.put("session", session);
        data.put("questions", questions);

        return ResponseEntity.ok(ApiResponse.ok(data));
    }

    @PutMapping("/{regId}/response")
    public ResponseEntity<ApiResponse<CbtSession>> saveResponse(
            @PathVariable String regId,
            @RequestBody CbtSession.Response response,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        Student student = getAuthenticatedStudent(userDetails);
        verifyOwnership(regId, student);

        CbtSession updated = cbtService.updateResponse(regId, response);
        return ResponseEntity.ok(ApiResponse.ok(updated));
    }

    @PostMapping("/{regId}/submit")
    public ResponseEntity<ApiResponse<String>> submitExam(
            @PathVariable String regId,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        Student student = getAuthenticatedStudent(userDetails);
        verifyOwnership(regId, student);

        cbtService.submitExam(regId);
        return ResponseEntity.ok(ApiResponse.ok("Exam submitted successfully"));
    }
}

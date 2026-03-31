package com.nta.jeemain.controller;

import com.nta.jeemain.entity.oracle.Exam;
import com.nta.jeemain.entity.oracle.ExamSession;
import com.nta.jeemain.repository.oracle.ExamRepository;
import com.nta.jeemain.repository.oracle.ExamSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/exams")
@RequiredArgsConstructor
public class ExamController {

    private final ExamRepository examRepository;
    private final ExamSessionRepository examSessionRepository;

    @GetMapping
    public ResponseEntity<List<Exam>> getAllExams() {
        return ResponseEntity.ok(examRepository.findAll());
    }

    @GetMapping("/{examId}/sessions")
    public ResponseEntity<List<ExamSession>> getSessionsByExam(@PathVariable String examId) {
        return ResponseEntity.ok(examSessionRepository.findByExam_ExamId(examId));
    }
}

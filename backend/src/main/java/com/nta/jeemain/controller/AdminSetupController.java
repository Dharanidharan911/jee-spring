package com.nta.jeemain.controller;

import com.nta.jeemain.entity.oracle.Exam;
import com.nta.jeemain.entity.oracle.ExamCenter;
import com.nta.jeemain.entity.oracle.ExamSession;
import com.nta.jeemain.entity.oracle.ExamShift;
import com.nta.jeemain.repository.oracle.ExamCenterRepository;
import com.nta.jeemain.repository.oracle.ExamRepository;
import com.nta.jeemain.repository.oracle.ExamSessionRepository;
import com.nta.jeemain.repository.oracle.ExamShiftRepository;
import com.nta.jeemain.repository.oracle.AllocationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/setup")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminSetupController {

    private final ExamRepository examRepository;
    private final ExamSessionRepository examSessionRepository;
    private final ExamShiftRepository examShiftRepository;
    private final ExamCenterRepository examCenterRepository;
    private final AllocationRepository allocationRepository;

    // --- Exam CRUD ---
    @GetMapping("/exams")
    public List<Exam> getAllExams() {
        return examRepository.findAll();
    }

    @PostMapping("/exams")
    public Exam createExam(@RequestBody Exam exam) {
        return examRepository.save(exam);
    }

    @DeleteMapping("/exams/{id}")
    public void deleteExam(@PathVariable String id) {
        examRepository.deleteById(id);
    }

    // --- Session CRUD ---
    @GetMapping("/sessions")
    public List<ExamSession> getAllSessions() {
        return examSessionRepository.findAll();
    }

    @PostMapping("/sessions")
    public ExamSession createSession(@RequestBody ExamSession session) {
        return examSessionRepository.save(session);
    }

    @DeleteMapping("/sessions/{id}")
    public void deleteSession(@PathVariable String id) {
        examSessionRepository.deleteById(id);
    }

    // --- Shift CRUD ---
    @GetMapping("/shifts")
    public List<ExamShift> getAllShifts() {
        return examShiftRepository.findAll();
    }

    @PostMapping("/shifts")
    public ExamShift createShift(@RequestBody ExamShift shift) {
        return examShiftRepository.save(shift);
    }

    @DeleteMapping("/shifts/{id}")
    public void deleteShift(@PathVariable String id) {
        examShiftRepository.deleteById(id);
    }

    // --- Center CRUD ---
    @GetMapping("/centers")
    public List<ExamCenter> getAllCenters() {
        return examCenterRepository.findAll();
    }

    @PostMapping("/centers")
    public ExamCenter createCenter(@RequestBody ExamCenter center) {
        return examCenterRepository.save(center);
    }

    @DeleteMapping("/centers/{id}")
    public void deleteCenter(@PathVariable String id) {
        examCenterRepository.deleteById(id);
    }

    // --- Allocation (Seat Assignment for Admit Card) ---
    @GetMapping("/allocations")
    public List<com.nta.jeemain.entity.oracle.Allocation> getAllAllocations() {
        return allocationRepository.findAll();
    }

    @PostMapping("/allocations")
    public com.nta.jeemain.entity.oracle.Allocation createAllocation(
            @RequestBody com.nta.jeemain.entity.oracle.Allocation allocation) {
        return allocationRepository.save(allocation);
    }
}


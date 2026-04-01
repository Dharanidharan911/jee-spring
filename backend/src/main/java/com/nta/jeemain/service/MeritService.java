package com.nta.jeemain.service;

import com.nta.jeemain.entity.oracle.Exam;
import com.nta.jeemain.entity.oracle.ExamSession;
import com.nta.jeemain.entity.oracle.MeritList;
import com.nta.jeemain.entity.oracle.Result;
import com.nta.jeemain.repository.oracle.ExamRepository;
import com.nta.jeemain.repository.oracle.ExamSessionRepository;
import com.nta.jeemain.repository.oracle.MeritListRepository;
import com.nta.jeemain.repository.oracle.ResultRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

// @Service — disabled until Oracle is available
@Slf4j
public class MeritService {

    private final ResultRepository resultRepository;
    private final MeritListRepository meritListRepository;
    private final ExamRepository examRepository;
    private final ExamSessionRepository examSessionRepository;

    public MeritService(ResultRepository resultRepository, MeritListRepository meritListRepository, ExamRepository examRepository, ExamSessionRepository examSessionRepository) {
        this.resultRepository = resultRepository;
        this.meritListRepository = meritListRepository;
        this.examRepository = examRepository;
        this.examSessionRepository = examSessionRepository;
    }

    @Transactional
    public void generateSessionPercentiles(String sessionId) {
        log.info("Generating percentiles for session: {}", sessionId);
        List<Result> sessionResults = resultRepository.findBySessionIdOrderedByMarks(sessionId);
        if (sessionResults.isEmpty()) return;

        int totalCandidates = sessionResults.size();
        for (int i = 0; i < sessionResults.size(); i++) {
            Result r = sessionResults.get(i);
            // NTA Percentile Formula: 100 * (Number of candidates with score EQUAL TO OR LESS THAN T1) / Total Number of candidates
            // Our list is ordered DESC, so candidates with scores equal or less are from index i to end.
            int candidatesWithLessOrEqualScore = totalCandidates - i; 
            double percentile = (100.0 * candidatesWithLessOrEqualScore) / totalCandidates;
            
            r.setOverallNtaScore(percentile);
            resultRepository.save(r);
        }
    }

    @Transactional
    public void generateFinalMeritList(String examId) {
        log.info("Generating Final Merit List for exam: {}", examId);
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found: " + examId));

        // Get all unique students who appeared in any session for this exam
        List<Result> allResults = resultRepository.findByExamIdOrderedByMarks(examId);
        if (allResults.isEmpty()) return;

        // Process final ranking (CRL)
        for (int i = 0; i < allResults.size(); i++) {
            Result r = allResults.get(i);
            r.setCrlRank(i + 1);
            resultRepository.save(r);

            // Update or Create MeritList entry
            MeritList meritEntry = meritListRepository.findByStudent_StudentIdAndExam_ExamId(
                    r.getRegistration().getStudent().getStudentId(), examId)
                    .orElse(new MeritList());

            if (meritEntry.getMeritId() == null) {
                meritEntry.setMeritId("MERIT" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
                meritEntry.setStudent(r.getRegistration().getStudent());
                meritEntry.setExam(exam);
            }

            // Simple logic: if multiple sessions, take the best NTA score
            double currentNta = r.getOverallNtaScore();
            if (meritEntry.getFinalNtaScore() == null || currentNta > meritEntry.getFinalNtaScore()) {
                meritEntry.setFinalNtaScore(currentNta);
                meritEntry.setFinalRank(i + 1);
                meritEntry.setBestSessionId(r.getRegistration().getSession().getSessionId());
                meritEntry.setBestRegId(r.getRegistration().getRegId());
            }

            // Eligibility for JEE Advanced (Top 250,000, simplified to rank < 250000)
            meritEntry.setJeeAdvancedEligible(meritEntry.getFinalRank() <= 250000 ? 1 : 0);
            meritEntry.setGeneratedAt(LocalDateTime.now());
            
            meritListRepository.save(meritEntry);
        }
    }
}

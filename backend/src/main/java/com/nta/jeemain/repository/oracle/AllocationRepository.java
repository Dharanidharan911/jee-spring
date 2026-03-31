package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Allocation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AllocationRepository extends JpaRepository<Allocation, String> {
    Optional<Allocation> findByRegistration_RegId(String regId);
    boolean existsByRegistration_RegIdAndShift_ShiftId(String regId, String shiftId);
}

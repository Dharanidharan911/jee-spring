package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.Allocation;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface AllocationRepository extends MongoRepository<Allocation, String> {
    Optional<Allocation> findByRegistration_RegId(String regId);
    boolean existsByRegistration_RegIdAndShift_ShiftId(String regId, String shiftId);
}

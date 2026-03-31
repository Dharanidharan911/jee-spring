package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.RegistrationPaper;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RegistrationPaperRepository extends JpaRepository<RegistrationPaper, Long> {
}

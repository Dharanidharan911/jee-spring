package com.nta.jeemain.repository.oracle;

import com.nta.jeemain.entity.oracle.RegistrationPaper;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface RegistrationPaperRepository extends MongoRepository<RegistrationPaper, String> {
}

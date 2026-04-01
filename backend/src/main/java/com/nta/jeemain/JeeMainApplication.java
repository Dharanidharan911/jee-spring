package com.nta.jeemain;

import com.nta.jeemain.entity.oracle.Student;
import com.nta.jeemain.repository.oracle.StudentRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration;
import org.springframework.boot.autoconfigure.data.jpa.JpaRepositoriesAutoConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

@SpringBootApplication(exclude = {
        DataSourceAutoConfiguration.class,
        HibernateJpaAutoConfiguration.class,
        JpaRepositoriesAutoConfiguration.class
})
public class JeeMainApplication {

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    public static void main(String[] args) {
        SpringApplication.run(JeeMainApplication.class, args);
    }

    @Bean
    public CommandLineRunner initAdmin(StudentRepository repository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!repository.existsByEmail(adminEmail)) {
                Student admin = new Student();
                admin.setStudentId("ADMIN001");
                admin.setFullName("NTA Administrator");
                admin.setEmail(adminEmail);
                admin.setPasswordHash(passwordEncoder.encode(adminPassword));
                admin.setAadharNumber("000000000000");
                admin.setPhone("0000000000");
                admin.setCreatedAt(LocalDateTime.now());
                repository.save(admin);
                System.out.println("DEBUG: Default admin account created: " + adminEmail);
            } else {
                System.out.println("DEBUG: Admin account already exists.");
            }
        };
    }
}

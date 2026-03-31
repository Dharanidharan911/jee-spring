package com.nta.jeemain.security;

import com.nta.jeemain.entity.oracle.Student;
import com.nta.jeemain.repository.oracle.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import java.util.ArrayList;
import java.util.List;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    private final StudentRepository studentRepository;

    public UserDetailsServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Value("${app.admin.email}")
    private String adminEmail;

    @jakarta.annotation.PostConstruct
    public void init() {
        System.out.println("DEBUG: UserDetailsServiceImpl initialized. Admin Email: [" + adminEmail + "]");
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Student not found with email: " + email));

        List<SimpleGrantedAuthority> authorities = new ArrayList<>();
        if (email.equalsIgnoreCase(adminEmail)) {
            authorities.add(new SimpleGrantedAuthority("ROLE_ADMIN"));
        } else {
            authorities.add(new SimpleGrantedAuthority("ROLE_STUDENT"));
        }

        return new User(
                student.getEmail(),
                student.getPasswordHash(),
                authorities
        );
    }
}

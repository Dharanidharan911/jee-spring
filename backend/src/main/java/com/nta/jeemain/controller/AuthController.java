package com.nta.jeemain.controller;

import com.nta.jeemain.dto.request.LoginRequest;
import com.nta.jeemain.dto.request.RegisterRequest;
import com.nta.jeemain.dto.response.AuthResponse;
import com.nta.jeemain.entity.oracle.Student;
import com.nta.jeemain.repository.oracle.StudentRepository;
import com.nta.jeemain.security.JwtUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AuthController(AuthenticationManager authenticationManager, StudentRepository studentRepository, PasswordEncoder passwordEncoder, JwtUtils jwtUtils) {
        this.authenticationManager = authenticationManager;
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        Student student = studentRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        
        String role = userDetails.getAuthorities().stream()
                .findFirst()
                .map(a -> a.getAuthority().replace("ROLE_", ""))
                .orElse("STUDENT");

        return ResponseEntity.ok(new AuthResponse(jwt, role, student.getStudentId(), student.getEmail(), student.getFullName()));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest signUpRequest) {
        if (studentRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity.badRequest().body("Error: Email is already in use!");
        }

        if (studentRepository.existsByAadharNumber(signUpRequest.getAadharNumber())) {
            return ResponseEntity.badRequest().body("Error: Aadhar Number is already registered!");
        }

        // Create new student's account
        Student student = new Student();
        student.setStudentId("STU" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        student.setFullName(signUpRequest.getFullName());
        student.setEmail(signUpRequest.getEmail());
        student.setPasswordHash(passwordEncoder.encode(signUpRequest.getPassword()));
        student.setAadharNumber(signUpRequest.getAadharNumber());
        student.setPhone(signUpRequest.getPhone());
        student.setCreatedAt(LocalDateTime.now());

        studentRepository.save(student);

        return ResponseEntity.ok("User registered successfully!");
    }
}

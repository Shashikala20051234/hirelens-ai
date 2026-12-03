package com.hirelens.controller;

import com.hirelens.dto.AuthDtos;
import com.hirelens.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register/candidate")
    @Operation(summary = "Register a candidate account")
    public ResponseEntity<AuthDtos.AuthResponse> registerCandidate(
            @Valid @RequestBody AuthDtos.CandidateRegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerCandidate(request));
    }

    @PostMapping("/register/recruiter")
    @Operation(summary = "Register a recruiter account and company")
    public ResponseEntity<AuthDtos.AuthResponse> registerRecruiter(
            @Valid @RequestBody AuthDtos.RecruiterRegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerRecruiter(request));
    }

    @PostMapping("/login")
    @Operation(summary = "Authenticate and receive a JWT")
    public AuthDtos.AuthResponse login(@Valid @RequestBody AuthDtos.LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    @Operation(summary = "Return the authenticated user")
    public AuthDtos.UserSummary me() {
        return authService.me();
    }
}

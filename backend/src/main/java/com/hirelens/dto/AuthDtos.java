package com.hirelens.dto;

import com.hirelens.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public final class AuthDtos {

    private AuthDtos() {
    }

    public record LoginRequest(
            @NotBlank(message = "Email is required.")
            @Email(message = "Enter a valid email address.")
            String email,

            @NotBlank(message = "Password is required.")
            String password
    ) {
    }

    public record CandidateRegisterRequest(
            @NotBlank(message = "Full name is required.")
            @Size(max = 120, message = "Full name must be 120 characters or fewer.")
            String fullName,

            @NotBlank(message = "Email is required.")
            @Email(message = "Enter a valid email address.")
            @Size(max = 190, message = "Email must be 190 characters or fewer.")
            String email,

            @NotBlank(message = "Password is required.")
            @Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters.")
            @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "Password must include a letter and a number.")
            String password,

            @Size(max = 180, message = "Headline must be 180 characters or fewer.")
            String headline,

            @Size(max = 160, message = "Location must be 160 characters or fewer.")
            String location
    ) {
    }

    public record RecruiterRegisterRequest(
            @NotBlank(message = "Full name is required.")
            @Size(max = 120, message = "Full name must be 120 characters or fewer.")
            String fullName,

            @NotBlank(message = "Email is required.")
            @Email(message = "Enter a valid email address.")
            @Size(max = 190, message = "Email must be 190 characters or fewer.")
            String email,

            @NotBlank(message = "Password is required.")
            @Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters.")
            @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "Password must include a letter and a number.")
            String password,

            @NotBlank(message = "Company name is required.")
            @Size(max = 160, message = "Company name must be 160 characters or fewer.")
            String companyName,

            @Size(max = 300, message = "Website must be 300 characters or fewer.")
            String companyWebsite,

            @Size(max = 120, message = "Industry must be 120 characters or fewer.")
            String companyIndustry,

            @Size(max = 160, message = "Location must be 160 characters or fewer.")
            String companyLocation,

            @Size(max = 120, message = "Job title must be 120 characters or fewer.")
            String jobTitle
    ) {
    }

    public record UserSummary(
            Long id,
            String fullName,
            String email,
            Role role,
            boolean active,
            Instant createdAt
    ) {
    }

    public record AuthResponse(
            String token,
            String tokenType,
            long expiresInMs,
            UserSummary user
    ) {
    }
}

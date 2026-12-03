package com.hirelens.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;

public final class ProfileDtos {

    private ProfileDtos() {
    }

    public record CandidateProfileRequest(
            @NotBlank(message = "Full name is required.")
            @Size(max = 120, message = "Full name must be 120 characters or fewer.")
            String fullName,

            @Size(max = 180, message = "Headline must be 180 characters or fewer.")
            String headline,

            @Size(max = 2000, message = "Bio must be 2000 characters or fewer.")
            String bio,

            @Size(max = 160, message = "Location must be 160 characters or fewer.")
            String location,

            @Size(max = 40, message = "Phone must be 40 characters or fewer.")
            String phone,

            @DecimalMin(value = "0.0", message = "Experience cannot be negative.")
            @DecimalMax(value = "60.0", message = "Experience cannot exceed 60 years.")
            BigDecimal experienceYears,

            @Size(max = 2000, message = "Education summary must be 2000 characters or fewer.")
            String educationSummary
    ) {
    }

    public record CandidateProfileResponse(
            Long id,
            String fullName,
            String email,
            String headline,
            String bio,
            String location,
            String phone,
            BigDecimal experienceYears,
            String educationSummary,
            boolean hasPhoto,
            Instant createdAt
    ) {
    }

    public record CompanyResponse(
            Long id,
            String name,
            String website,
            String industry,
            String companySize,
            String location,
            String description,
            String logoUrl
    ) {
    }

    public record RecruiterProfileRequest(
            @NotBlank(message = "Full name is required.")
            @Size(max = 120, message = "Full name must be 120 characters or fewer.")
            String fullName,

            @Size(max = 120, message = "Job title must be 120 characters or fewer.")
            String jobTitle,

            @Size(max = 40, message = "Phone must be 40 characters or fewer.")
            String phone,

            @NotBlank(message = "Company name is required.")
            @Size(max = 160, message = "Company name must be 160 characters or fewer.")
            String companyName,

            @Size(max = 300, message = "Website must be 300 characters or fewer.")
            String website,

            @Size(max = 120, message = "Industry must be 120 characters or fewer.")
            String industry,

            @Size(max = 60, message = "Company size must be 60 characters or fewer.")
            String companySize,

            @Size(max = 160, message = "Company location must be 160 characters or fewer.")
            String location,

            @Size(max = 3000, message = "Description must be 3000 characters or fewer.")
            String description,

            @Size(max = 500, message = "Logo URL must be 500 characters or fewer.")
            String logoUrl
    ) {
    }

    public record RecruiterProfileResponse(
            Long id,
            String fullName,
            String email,
            String jobTitle,
            String phone,
            CompanyResponse company
    ) {
    }

    public record UserStatusRequest(
            @NotNull(message = "Active status is required.")
            Boolean active
    ) {
    }
}

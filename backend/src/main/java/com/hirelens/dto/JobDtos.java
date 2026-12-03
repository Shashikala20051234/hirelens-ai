package com.hirelens.dto;

import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.WorkMode;
import com.hirelens.service.intelligence.MatchAnalysis;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

public final class JobDtos {

    private JobDtos() {
    }

    public record JobRequest(
            @jakarta.validation.constraints.NotBlank(message = "Job title is required.")
            @jakarta.validation.constraints.Size(max = 180, message = "Title must be 180 characters or fewer.")
            String title,

            @jakarta.validation.constraints.NotBlank(message = "Job description is required.")
            @jakarta.validation.constraints.Size(min = 50, max = 12000, message = "Description must be between 50 and 12000 characters.")
            String description,

            @jakarta.validation.constraints.Size(max = 6000, message = "Responsibilities must be 6000 characters or fewer.")
            String responsibilities,

            @jakarta.validation.constraints.Size(max = 6000, message = "Qualifications must be 6000 characters or fewer.")
            String qualifications,

            @jakarta.validation.constraints.NotBlank(message = "Location is required.")
            @jakarta.validation.constraints.Size(max = 160, message = "Location must be 160 characters or fewer.")
            String location,

            @jakarta.validation.constraints.NotNull(message = "Employment type is required.")
            EmploymentType employmentType,

            @jakarta.validation.constraints.NotNull(message = "Work mode is required.")
            WorkMode workMode,

            @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Minimum experience cannot be negative.")
            @jakarta.validation.constraints.DecimalMax(value = "60.0", message = "Minimum experience cannot exceed 60 years.")
            BigDecimal minExperience,

            @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Maximum experience cannot be negative.")
            @jakarta.validation.constraints.DecimalMax(value = "60.0", message = "Maximum experience cannot exceed 60 years.")
            BigDecimal maxExperience,

            @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Salary cannot be negative.")
            BigDecimal salaryMin,

            @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Salary cannot be negative.")
            BigDecimal salaryMax,

            @jakarta.validation.constraints.Pattern(regexp = "^[A-Z]{3}$", message = "Currency must be a 3-letter ISO code.")
            String currency,

            @jakarta.validation.constraints.NotNull(message = "Status is required.")
            JobStatus status,

            @jakarta.validation.constraints.FutureOrPresent(message = "Closing date cannot be in the past.")
            LocalDate closingDate,

            @jakarta.validation.constraints.NotEmpty(message = "Add at least one required skill.")
            @jakarta.validation.constraints.Size(max = 20, message = "A job can list at most 20 required skills.")
            List<@jakarta.validation.constraints.NotBlank String> requiredSkills
    ) {
    }

    public record JobStatusRequest(
            @jakarta.validation.constraints.NotNull(message = "Status is required.")
            JobStatus status
    ) {
    }

    public record JobSummaryResponse(
            Long id,
            String title,
            String companyName,
            String companyLogoUrl,
            String location,
            EmploymentType employmentType,
            WorkMode workMode,
            JobStatus status,
            BigDecimal minExperience,
            BigDecimal maxExperience,
            BigDecimal salaryMin,
            BigDecimal salaryMax,
            String currency,
            Instant postedAt,
            Instant createdAt,
            List<String> requiredSkills,
            long applicantCount
    ) {
    }

    public record JobDetailResponse(
            Long id,
            String title,
            String description,
            String responsibilities,
            String qualifications,
            String companyName,
            String companyLogoUrl,
            ProfileDtos.CompanyResponse company,
            String recruiterName,
            String location,
            EmploymentType employmentType,
            WorkMode workMode,
            JobStatus status,
            BigDecimal minExperience,
            BigDecimal maxExperience,
            BigDecimal salaryMin,
            BigDecimal salaryMax,
            String currency,
            LocalDate closingDate,
            Instant postedAt,
            Instant createdAt,
            List<String> requiredSkills,
            long applicantCount,
            MatchDtos.MatchResponse match,
            boolean applied
    ) {
    }

    public record JobWithMatchResponse(
            JobSummaryResponse job,
            MatchDtos.MatchResponse match,
            boolean applied
    ) {
    }

    public static final class MatchDtos {

        private MatchDtos() {
        }

        public record MatchResponse(
                BigDecimal score,
                List<String> requiredSkills,
                List<String> matchedSkills,
                List<String> missingSkills,
                List<String> additionalSkills,
                List<String> suggestedSkills,
                String explanation
        ) {
            public static MatchResponse from(MatchAnalysis analysis) {
                if (analysis == null) {
                    return null;
                }
                return new MatchResponse(
                        analysis.score(),
                        analysis.requiredSkills(),
                        analysis.matchedSkills(),
                        analysis.missingSkills(),
                        analysis.additionalSkills(),
                        analysis.suggestedSkills(),
                        analysis.explanation());
            }
        }
    }
}

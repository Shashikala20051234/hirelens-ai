package com.hirelens.dto;

import com.hirelens.entity.ApplicationStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public final class ApplicationDtos {

    private ApplicationDtos() {
    }

    public record ApplyRequest(
            @NotNull(message = "Select a job to apply for.")
            Long jobId,

            @NotNull(message = "Select a resume for this application.")
            Long resumeId,

            @Size(max = 4000, message = "Cover letter must be 4000 characters or fewer.")
            String coverLetter
    ) {
    }

    public record StatusUpdateRequest(
            @NotNull(message = "Select a new status.")
            ApplicationStatus status,

            @Size(max = 2000, message = "Recruiter note must be 2000 characters or fewer.")
            String recruiterNote
    ) {
    }

    public record CandidateSummary(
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
            List<String> skills
    ) {
    }

    public record ApplicationResponse(
            Long id,
            ApplicationStatus status,
            String coverLetter,
            String recruiterNote,
            Instant appliedAt,
            Instant updatedAt,
            JobDtos.JobSummaryResponse job,
            CandidateSummary candidate,
            ResumeDtos.ResumeSummaryResponse resume,
            JobDtos.MatchDtos.MatchResponse match
    ) {
    }

    public record ApplicationStatusUpdateResponse(
            Long id,
            ApplicationStatus status,
            String recruiterNote,
            Instant updatedAt
    ) {
    }
}

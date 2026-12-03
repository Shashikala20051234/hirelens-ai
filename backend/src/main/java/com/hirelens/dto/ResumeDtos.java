package com.hirelens.dto;

import com.hirelens.entity.AnalysisStatus;

import java.time.Instant;
import java.util.List;

public final class ResumeDtos {

    private ResumeDtos() {
    }

    public record ResumeSummaryResponse(
            Long id,
            String originalFilename,
            String contentType,
            long sizeBytes,
            boolean primary,
            AnalysisStatus analysisStatus,
            List<String> skills,
            String educationSummary,
            String experienceSummary,
            Instant parsedAt,
            Instant createdAt
    ) {
    }

    public record ResumeDetailResponse(
            Long id,
            String originalFilename,
            String contentType,
            long sizeBytes,
            boolean primary,
            AnalysisStatus analysisStatus,
            String errorMessage,
            List<String> skills,
            String educationSummary,
            String experienceSummary,
            String extractedText,
            Instant parsedAt,
            Instant createdAt
    ) {
    }

    public record ResumeUploadResponse(
            ResumeDetailResponse resume,
            String message
    ) {
    }
}

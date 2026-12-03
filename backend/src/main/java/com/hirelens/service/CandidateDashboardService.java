package com.hirelens.service;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.ResumeDtos;
import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Resume;
import com.hirelens.mapper.ApplicationMapper;
import com.hirelens.mapper.ResumeMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.ResumeRepository;
import com.hirelens.security.CurrentUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CandidateDashboardService {

    private final CurrentUserService currentUserService;
    private final ApplicationRepository applicationRepository;
    private final ResumeRepository resumeRepository;
    private final CandidateJobService candidateJobService;
    private final ApplicationMapper applicationMapper;
    private final ResumeMapper resumeMapper;

    @Transactional(readOnly = true)
    public DashboardDtos.CandidateDashboardResponse dashboard() {
        CandidateProfile candidate = currentUserService.candidate();
        Long candidateId = candidate.getId();
        Resume primary = resumeRepository
                .findFirstByCandidateIdAndPrimaryResumeTrueOrderByCreatedAtDesc(candidateId).orElse(null);

        Map<String, Long> statusCounts = emptyStatusCounts();
        for (Object[] row : applicationRepository.countByStatusForCandidate(candidateId)) {
            statusCounts.put(((ApplicationStatus) row[0]).name(), ((Number) row[1]).longValue());
        }
        long total = statusCounts.values().stream().mapToLong(Long::longValue).sum();
        long active = statusCounts.get(ApplicationStatus.APPLIED.name())
                + statusCounts.get(ApplicationStatus.REVIEWING.name())
                + statusCounts.get(ApplicationStatus.SHORTLISTED.name())
                + statusCounts.get(ApplicationStatus.INTERVIEW.name())
                + statusCounts.get(ApplicationStatus.OFFERED.name());
        long offers = statusCounts.get(ApplicationStatus.OFFERED.name()) + statusCounts.get(ApplicationStatus.HIRED.name());

        List<Application> recent = applicationRepository.findRecentForCandidate(candidateId, PageRequest.of(0, 5));
        List<ApplicationDtos.ApplicationResponse> recentResponses = recent.stream()
                .map(applicationMapper::toResponse).toList();

        DashboardDtos.SkillGapResponse gap = candidateJobService.skillGap();
        int skillCount = primary == null ? 0 : primary.getSkills().size();
        ResumeDtos.ResumeSummaryResponse primaryResponse = primary == null ? null : resumeMapper.toSummary(primary);

        return new DashboardDtos.CandidateDashboardResponse(
                profileCompletion(candidate, primary),
                total,
                active,
                statusCounts.get(ApplicationStatus.INTERVIEW.name()),
                offers,
                resumeRepository.countByCandidateId(candidateId),
                skillCount,
                primaryResponse,
                gap.recommendedJobs().stream().limit(4).toList(),
                recentResponses,
                statusCounts,
                gap.topMissingSkills().stream().limit(4).toList());
    }

    private Map<String, Long> emptyStatusCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            counts.put(status.name(), 0L);
        }
        return counts;
    }

    private int profileCompletion(CandidateProfile candidate, Resume primary) {
        int score = 0;
        if (hasText(candidate.getHeadline())) score += 10;
        if (hasText(candidate.getBio())) score += 10;
        if (hasText(candidate.getLocation())) score += 10;
        if (hasText(candidate.getPhone())) score += 5;
        if (candidate.getExperienceYears() != null) score += 10;
        if (hasText(candidate.getEducationSummary())) score += 10;
        if (primary != null) score += 25;
        if (primary != null && primary.getSkills().size() >= 3) score += 20;
        return Math.min(100, score);
    }

    private boolean hasText(String value) {
        return value != null && !value.isBlank();
    }
}

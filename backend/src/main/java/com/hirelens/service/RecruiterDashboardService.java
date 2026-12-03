package com.hirelens.service;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.SkillDtos;
import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.mapper.ApplicationMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.SkillRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.util.SkillCatalog;
import com.hirelens.util.TimeSeriesUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class RecruiterDashboardService {

    private final CurrentUserService currentUserService;
    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final SkillRepository skillRepository;
    private final ApplicationMapper applicationMapper;
    private final SkillCatalog skillCatalog;

    @Transactional(readOnly = true)
    public DashboardDtos.RecruiterDashboardResponse dashboard() {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Long recruiterId = recruiter.getId();

        Map<String, Long> statusCounts = statusCounts(recruiterId);
        long totalApplications = statusCounts.values().stream().mapToLong(Long::longValue).sum();
        double average = roundOne(applicationRepository.averageMatchScoreForRecruiter(recruiterId));
        List<DashboardDtos.TimePointResponse> trend = TimeSeriesUtil.fillDaily(
                applicationRepository.applicationsPerDayForRecruiter(recruiterId,
                        TimeSeriesUtil.sinceDays(30)), 30);
        List<Application> recent = applicationRepository.findRecentForRecruiter(recruiterId, PageRequest.of(0, 6));
        List<ApplicationDtos.ApplicationResponse> recentResponses = recent.stream()
                .map(applicationMapper::toResponse).toList();
        List<DashboardDtos.JobPerformanceResponse> topJobs = jobPerformance(recruiterId, 5);

        return new DashboardDtos.RecruiterDashboardResponse(
                jobRepository.countByRecruiterId(recruiterId),
                jobRepository.countByRecruiterIdAndStatus(recruiterId, JobStatus.OPEN),
                totalApplications,
                statusCounts.get(ApplicationStatus.APPLIED.name()),
                statusCounts.get(ApplicationStatus.SHORTLISTED.name()),
                statusCounts.get(ApplicationStatus.INTERVIEW.name()),
                statusCounts.get(ApplicationStatus.HIRED.name()),
                average,
                statusCounts,
                trend,
                topJobs,
                recentResponses,
                topSkills(recruiterId, 6));
    }

    @Transactional(readOnly = true)
    public DashboardDtos.RecruiterAnalyticsResponse analytics() {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Long recruiterId = recruiter.getId();
        Map<String, Long> statusCounts = statusCounts(recruiterId);
        long totalApplications = statusCounts.values().stream().mapToLong(Long::longValue).sum();
        long advanced = statusCounts.get(ApplicationStatus.SHORTLISTED.name())
                + statusCounts.get(ApplicationStatus.INTERVIEW.name())
                + statusCounts.get(ApplicationStatus.OFFERED.name())
                + statusCounts.get(ApplicationStatus.HIRED.name());
        double shortlistRate = totalApplications == 0 ? 0.0
                : roundOne(advanced * 100.0 / totalApplications);

        return new DashboardDtos.RecruiterAnalyticsResponse(
                jobRepository.countByRecruiterId(recruiterId),
                jobRepository.countByRecruiterIdAndStatus(recruiterId, JobStatus.OPEN),
                totalApplications,
                roundOne(applicationRepository.averageMatchScoreForRecruiter(recruiterId)),
                shortlistRate,
                statusCounts,
                TimeSeriesUtil.fillDaily(applicationRepository.applicationsPerDayForRecruiter(
                        recruiterId, TimeSeriesUtil.sinceDays(30)), 30),
                jobPerformance(recruiterId, 8),
                topSkills(recruiterId, 8));
    }

    private Map<String, Long> statusCounts(Long recruiterId) {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            counts.put(status.name(), 0L);
        }
        for (Object[] row : applicationRepository.countByStatusForRecruiter(recruiterId)) {
            counts.put(((ApplicationStatus) row[0]).name(), ((Number) row[1]).longValue());
        }
        return counts;
    }

    private List<DashboardDtos.JobPerformanceResponse> jobPerformance(Long recruiterId, int limit) {
        List<DashboardDtos.JobPerformanceResponse> result = new ArrayList<>();
        for (Object[] row : applicationRepository.applicationsPerJob(recruiterId)) {
            if (result.size() >= limit) {
                break;
            }
            result.add(new DashboardDtos.JobPerformanceResponse(
                    ((Number) row[0]).longValue(),
                    (String) row[1],
                    ((JobStatus) row[2]).name(),
                    ((Number) row[3]).longValue()));
        }
        return result;
    }

    private List<SkillDtos.SkillDemandResponse> topSkills(Long recruiterId, int limit) {
        return skillRepository.findTopSkillsForRecruiter(recruiterId).stream()
                .limit(limit)
                .map(row -> new SkillDtos.SkillDemandResponse(
                        (String) row[0],
                        skillCatalog.categoryOf((String) row[0]),
                        ((Number) row[1]).longValue(),
                        skillCatalog.learningResource((String) row[0]),
                        false))
                .toList();
    }

    private double roundOne(Double value) {
        if (value == null) {
            return 0.0;
        }
        return Math.round(value * 10.0) / 10.0;
    }
}

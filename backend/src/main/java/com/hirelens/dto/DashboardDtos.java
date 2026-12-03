package com.hirelens.dto;

import com.hirelens.entity.Role;

import java.util.List;
import java.util.Map;

public final class DashboardDtos {

    private DashboardDtos() {
    }

    public record TimePointResponse(String date, long count) {
    }

    public record CandidateDashboardResponse(
            int profileCompletion,
            long totalApplications,
            long activeApplications,
            long interviews,
            long offers,
            long resumeCount,
            int skillCount,
            ResumeDtos.ResumeSummaryResponse primaryResume,
            List<JobDtos.JobWithMatchResponse> recommendedJobs,
            List<ApplicationDtos.ApplicationResponse> recentApplications,
            Map<String, Long> applicationStatusCounts,
            List<SkillDtos.SkillDemandResponse> topMissingSkills
    ) {
    }

    public record JobPerformanceResponse(
            Long jobId,
            String title,
            String status,
            long applications
    ) {
    }

    public record RecruiterDashboardResponse(
            long totalJobs,
            long openJobs,
            long totalApplications,
            long newApplications,
            long shortlisted,
            long interviews,
            long hires,
            double averageMatchScore,
            Map<String, Long> applicationStatusCounts,
            List<TimePointResponse> applicationTrend,
            List<JobPerformanceResponse> topJobs,
            List<ApplicationDtos.ApplicationResponse> recentApplications,
            List<SkillDtos.SkillDemandResponse> topRequiredSkills
    ) {
    }

    public record RecruiterAnalyticsResponse(
            long totalJobs,
            long openJobs,
            long totalApplications,
            double averageMatchScore,
            double shortlistRate,
            Map<String, Long> applicationStatusCounts,
            List<TimePointResponse> applicationTrend,
            List<JobPerformanceResponse> jobPerformance,
            List<SkillDtos.SkillDemandResponse> topRequiredSkills
    ) {
    }

    public record AdminDashboardResponse(
            long totalUsers,
            long candidates,
            long recruiters,
            long admins,
            long activeUsers,
            long inactiveUsers,
            long totalJobs,
            long openJobs,
            long totalApplications,
            long totalCompanies,
            Map<String, Long> roleCounts,
            Map<String, Long> jobStatusCounts,
            Map<String, Long> applicationStatusCounts,
            List<TimePointResponse> applicationTrend,
            List<AuthDtos.UserSummary> recentUsers,
            List<SkillDtos.SkillDemandResponse> topSkills
    ) {
    }

    public record AdminAnalyticsResponse(
            long totalUsers,
            long newUsersLast30Days,
            long totalJobs,
            long totalApplications,
            double averageMatchScore,
            Map<String, Long> roleCounts,
            Map<String, Long> jobStatusCounts,
            Map<String, Long> applicationStatusCounts,
            List<TimePointResponse> applicationTrend,
            List<TimePointResponse> userGrowthTrend,
            List<SkillDtos.SkillDemandResponse> topSkills
    ) {
    }

    public record SkillGapResponse(
            List<String> candidateSkills,
            long totalOpenJobs,
            long jobsAnalyzed,
            List<SkillDtos.SkillDemandResponse> topMissingSkills,
            List<JobDtos.JobWithMatchResponse> recommendedJobs
    ) {
    }

    public record PublicStatsResponse(
            long openJobs,
            long companies,
            long candidates,
            long applications
    ) {
    }

    public record PlatformRoleStats(
            Role role,
            long count
    ) {
    }
}

package com.hirelens.service;

import com.hirelens.dto.AuthDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.SkillDtos;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.Role;
import com.hirelens.entity.User;
import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ConflictException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.JobMapper;
import com.hirelens.mapper.ProfileMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.CompanyRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.SkillRepository;
import com.hirelens.repository.UserRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.util.SkillCatalog;
import com.hirelens.util.TimeSeriesUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final ApplicationRepository applicationRepository;
    private final SkillRepository skillRepository;
    private final CurrentUserService currentUserService;
    private final ProfileMapper profileMapper;
    private final JobMapper jobMapper;
    private final SkillCatalog skillCatalog;

    @Transactional(readOnly = true)
    public DashboardDtos.AdminDashboardResponse dashboard() {
        long candidates = userRepository.countByRole(Role.CANDIDATE);
        long recruiters = userRepository.countByRole(Role.RECRUITER);
        long admins = userRepository.countByRole(Role.ADMIN);
        Map<String, Long> roleCounts = new LinkedHashMap<>();
        roleCounts.put(Role.CANDIDATE.name(), candidates);
        roleCounts.put(Role.RECRUITER.name(), recruiters);
        roleCounts.put(Role.ADMIN.name(), admins);

        Map<String, Long> jobCounts = jobStatusCounts();
        Map<String, Long> applicationCounts = applicationStatusCounts();

        List<AuthDtos.UserSummary> recentUsers = userRepository.findTop8ByOrderByCreatedAtDesc().stream()
                .map(profileMapper::toUserSummary).toList();

        return new DashboardDtos.AdminDashboardResponse(
                userRepository.count(),
                candidates,
                recruiters,
                admins,
                userRepository.countByActiveTrue(),
                userRepository.countByActiveFalse(),
                jobRepository.count(),
                jobRepository.countByStatus(JobStatus.OPEN),
                applicationRepository.count(),
                companyRepository.count(),
                roleCounts,
                jobCounts,
                applicationCounts,
                TimeSeriesUtil.fillDaily(applicationRepository.applicationsPerDay(TimeSeriesUtil.sinceDays(30)), 30),
                recentUsers,
                topSkills(5));
    }

    @Transactional(readOnly = true)
    public DashboardDtos.AdminAnalyticsResponse analytics() {
        Instant since = TimeSeriesUtil.sinceDays(30);
        List<User> newUsers = userRepository.findByCreatedAtAfterOrderByCreatedAtAsc(since);
        Map<LocalDate, Long> userDays = new LinkedHashMap<>();
        for (User user : newUsers) {
            LocalDate day = user.getCreatedAt().atZone(ZoneOffset.UTC).toLocalDate();
            userDays.merge(day, 1L, Long::sum);
        }
        List<DashboardDtos.TimePointResponse> userTrend = new ArrayList<>();
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        for (int i = 29; i >= 0; i--) {
            LocalDate day = today.minusDays(i);
            userTrend.add(new DashboardDtos.TimePointResponse(day.toString(), userDays.getOrDefault(day, 0L)));
        }

        Double avg = applicationRepository.averageMatchScoreAll();
        return new DashboardDtos.AdminAnalyticsResponse(
                userRepository.count(),
                newUsers.size(),
                jobRepository.count(),
                applicationRepository.count(),
                avg == null ? 0.0 : Math.round(avg * 10.0) / 10.0,
                roleCounts(),
                jobStatusCounts(),
                applicationStatusCounts(),
                TimeSeriesUtil.fillDaily(applicationRepository.applicationsPerDay(TimeSeriesUtil.sinceDays(30)), 30),
                userTrend,
                topSkills(8));
    }

    @Transactional(readOnly = true)
    public PageResponse<AuthDtos.UserSummary> listUsers(Role role, Boolean active, String query,
                                                        int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<User> users = userRepository.search(role, active, like(query), pageable);
        return PageResponse.from(users, profileMapper::toUserSummary);
    }

    @Transactional
    public AuthDtos.UserSummary setUserActive(Long userId, boolean active) {
        User admin = currentUserService.user();
        User target = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));
        if (target.getId().equals(admin.getId()) && !active) {
            throw new BadRequestException("You cannot deactivate your own administrator account.");
        }
        if (target.getRole() == Role.ADMIN && target.isActive() && !active
                && userRepository.countByRoleAndActiveTrue(Role.ADMIN) <= 1) {
            throw new ConflictException("At least one active administrator must remain.");
        }
        target.setActive(active);
        return profileMapper.toUserSummary(userRepository.save(target));
    }

    @Transactional(readOnly = true)
    public PageResponse<JobDtos.JobSummaryResponse> listJobs(JobStatus status, String query, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Job> jobs = jobRepository.searchForAdmin(status, like(query), pageable);
        return PageResponse.from(jobs, job -> jobMapper.toSummary(job, applicationRepository.countByJobId(job.getId())));
    }

    @Transactional
    public JobDtos.JobSummaryResponse setJobStatus(Long jobId, JobStatus status) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
        job.setStatus(status);
        if (status == JobStatus.OPEN && job.getPostedAt() == null) {
            job.setPostedAt(Instant.now());
        }
        job = jobRepository.save(job);
        return jobMapper.toSummary(job, applicationRepository.countByJobId(jobId));
    }

    private Map<String, Long> roleCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (Role role : Role.values()) {
            counts.put(role.name(), userRepository.countByRole(role));
        }
        return counts;
    }

    private Map<String, Long> jobStatusCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (JobStatus status : JobStatus.values()) {
            counts.put(status.name(), jobRepository.countByStatus(status));
        }
        return counts;
    }

    private Map<String, Long> applicationStatusCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            counts.put(status.name(), 0L);
        }
        for (Object[] row : applicationRepository.countByStatusAll()) {
            counts.put(((ApplicationStatus) row[0]).name(), ((Number) row[1]).longValue());
        }
        return counts;
    }

    private List<SkillDtos.SkillDemandResponse> topSkills(int limit) {
        return skillRepository.findTopSkillsInOpenJobs().stream()
                .limit(limit)
                .map(row -> new SkillDtos.SkillDemandResponse(
                        (String) row[0],
                        skillCatalog.categoryOf((String) row[0]),
                        ((Number) row[1]).longValue(),
                        skillCatalog.learningResource((String) row[0]),
                        false))
                .toList();
    }

    private int clampSize(int size) {
        return Math.min(50, Math.max(1, size));
    }

    private String like(String value) {
        return value == null || value.isBlank() ? null : "%" + value.trim().toLowerCase(Locale.ROOT) + "%";
    }
}

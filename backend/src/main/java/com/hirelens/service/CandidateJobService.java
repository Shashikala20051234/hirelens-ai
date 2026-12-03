package com.hirelens.service;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.SkillDtos;
import com.hirelens.entity.AnalysisStatus;
import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.Resume;
import com.hirelens.entity.Skill;
import com.hirelens.entity.WorkMode;
import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ConflictException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.ApplicationMapper;
import com.hirelens.mapper.JobMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.ResumeRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.service.intelligence.MatchAnalysis;
import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class CandidateJobService {

    private final CurrentUserService currentUserService;
    private final JobRepository jobRepository;
    private final ResumeRepository resumeRepository;
    private final ApplicationRepository applicationRepository;
    private final JobMapper jobMapper;
    private final ApplicationMapper applicationMapper;
    private final MatchService matchService;
    private final SkillCatalog skillCatalog;

    @Transactional(readOnly = true)
    public PageResponse<JobDtos.JobWithMatchResponse> browseJobs(String query, String location,
                                                                 EmploymentType employmentType,
                                                                 WorkMode workMode, int page, int size) {
        CandidateProfile candidate = currentUserService.candidate();
        Resume primary = primaryResume(candidate.getId());
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Order.desc("postedAt"), Sort.Order.desc("createdAt")));
        Page<Job> jobs = jobRepository.searchPublic(JobStatus.OPEN, like(query), like(location),
                employmentType, workMode, pageable);
        return PageResponse.from(jobs, job -> toJobWithMatch(job, primary, candidate.getId()));
    }

    @Transactional(readOnly = true)
    public JobDtos.JobDetailResponse getJob(Long jobId) {
        CandidateProfile candidate = currentUserService.candidate();
        Job job = jobRepository.findById(jobId)
                .filter(found -> found.getStatus() == JobStatus.OPEN)
                .orElseThrow(() -> new ResourceNotFoundException("This job is not open or no longer exists."));
        if (job.getClosingDate() != null && job.getClosingDate().isBefore(LocalDate.now())) {
            throw new ResourceNotFoundException("This job is no longer accepting applications.");
        }
        Resume primary = primaryResume(candidate.getId());
        return jobMapper.toDetail(
                job,
                matchService.analyseForResponse(primary, job),
                applicationRepository.existsByJobIdAndCandidateId(jobId, candidate.getId()),
                0);
    }

    @Transactional
    public ApplicationDtos.ApplicationResponse apply(ApplicationDtos.ApplyRequest request) {
        CandidateProfile candidate = currentUserService.candidate();
        Job job = jobRepository.findById(request.jobId())
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
        if (job.getStatus() != JobStatus.OPEN) {
            throw new BadRequestException("This job is not currently open for applications.");
        }
        if (job.getClosingDate() != null && job.getClosingDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("The application deadline for this job has passed.");
        }
        if (applicationRepository.existsByJobIdAndCandidateId(job.getId(), candidate.getId())) {
            throw new ConflictException("You have already applied to this job.");
        }
        Resume resume = resumeRepository.findByIdAndCandidateId(request.resumeId(), candidate.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Select one of your own resumes."));
        if (resume.getAnalysisStatus() != AnalysisStatus.PARSED) {
            throw new BadRequestException("This resume has not been analysed successfully. Upload a readable resume first.");
        }

        Application application = new Application();
        application.setJob(job);
        application.setCandidate(candidate);
        application.setResume(resume);
        application.setStatus(ApplicationStatus.APPLIED);
        application.setCoverLetter(trimToNull(request.coverLetter()));
        application = applicationRepository.saveAndFlush(application);

        MatchAnalysis analysis = matchService.analyse(resume, job);
        matchService.storeMatch(application, analysis);
        return applicationMapper.toResponse(application);
    }

    @Transactional(readOnly = true)
    public PageResponse<ApplicationDtos.ApplicationResponse> myApplications(ApplicationStatus status,
                                                                           int page, int size) {
        CandidateProfile candidate = currentUserService.candidate();
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Direction.DESC, "appliedAt"));
        Page<Application> applications = applicationRepository.findByCandidate(candidate.getId(), status, pageable);
        return PageResponse.from(applications, applicationMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public ApplicationDtos.ApplicationResponse getMyApplication(Long applicationId) {
        CandidateProfile candidate = currentUserService.candidate();
        Application application = applicationRepository.findByIdAndCandidateId(applicationId, candidate.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
        return applicationMapper.toResponse(application);
    }

    @Transactional
    public ApplicationDtos.ApplicationResponse withdraw(Long applicationId) {
        CandidateProfile candidate = currentUserService.candidate();
        Application application = applicationRepository.findByIdAndCandidateId(applicationId, candidate.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
        if (application.getStatus() == ApplicationStatus.WITHDRAWN) {
            throw new BadRequestException("This application is already withdrawn.");
        }
        if (application.getStatus() == ApplicationStatus.HIRED) {
            throw new BadRequestException("A completed hire cannot be withdrawn.");
        }
        application.setStatus(ApplicationStatus.WITHDRAWN);
        application = applicationRepository.save(application);
        return applicationMapper.toResponse(application);
    }

    @Transactional(readOnly = true)
    public DashboardDtos.SkillGapResponse skillGap() {
        CandidateProfile candidate = currentUserService.candidate();
        Resume primary = primaryResume(candidate.getId());
        List<String> candidateSkills = primary == null ? List.of() : primary.getSkills().stream()
                .map(Skill::getName).sorted().toList();
        Set<String> skillSet = new HashSet<>(candidateSkills);
        List<Job> openJobs = jobRepository.findOpenJobs();

        Map<String, Long> demand = new HashMap<>();
        for (Job job : openJobs) {
            for (Skill skill : job.getRequiredSkills()) {
                if (!skillSet.contains(skill.getName())) {
                    demand.merge(skill.getName(), 1L, Long::sum);
                }
            }
        }
        List<SkillDtos.SkillDemandResponse> topMissing = demand.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed()
                        .thenComparing(Map.Entry.comparingByKey()))
                .limit(10)
                .map(entry -> new SkillDtos.SkillDemandResponse(
                        entry.getKey(),
                        skillCatalog.categoryOf(entry.getKey()),
                        entry.getValue(),
                        skillCatalog.learningResource(entry.getKey()),
                        false))
                .toList();

        List<JobDtos.JobWithMatchResponse> recommended = recommendedJobs(primary, candidate.getId(), 6);
        return new DashboardDtos.SkillGapResponse(
                candidateSkills,
                openJobs.size(),
                openJobs.size(),
                topMissing,
                recommended);
    }

    public List<JobDtos.JobWithMatchResponse> recommendedJobs(Resume resume, Long candidateId, int limit) {
        if (resume == null) {
            return List.of();
        }
        List<JobDtos.JobWithMatchResponse> scored = new ArrayList<>();
        for (Job job : jobRepository.findOpenJobs()) {
            JobDtos.JobWithMatchResponse item = toJobWithMatch(job, resume, candidateId);
            scored.add(item);
        }
        return scored.stream()
                .sorted(Comparator.comparing(
                        (JobDtos.JobWithMatchResponse item) -> item.match() == null
                                ? BigDecimal.ZERO : item.match().score()).reversed())
                .limit(limit)
                .toList();
    }

    private JobDtos.JobWithMatchResponse toJobWithMatch(Job job, Resume resume, Long candidateId) {
        return new JobDtos.JobWithMatchResponse(
                jobMapper.toSummary(job),
                matchService.analyseForResponse(resume, job),
                applicationRepository.existsByJobIdAndCandidateId(job.getId(), candidateId));
    }

    private Resume primaryResume(Long candidateId) {
        return resumeRepository.findFirstByCandidateIdAndPrimaryResumeTrueOrderByCreatedAtDesc(candidateId)
                .orElse(null);
    }

    private int clampSize(int size) {
        return Math.min(50, Math.max(1, size));
    }

    private String like(String value) {
        return value == null || value.isBlank() ? null : "%" + value.trim().toLowerCase(Locale.ROOT) + "%";
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}

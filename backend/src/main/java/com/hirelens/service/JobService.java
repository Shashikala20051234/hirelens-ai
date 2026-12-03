package com.hirelens.service;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.Skill;
import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ConflictException;
import com.hirelens.exception.ForbiddenException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.ApplicationMapper;
import com.hirelens.mapper.JobMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.SkillRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final SkillRepository skillRepository;
    private final ApplicationRepository applicationRepository;
    private final CurrentUserService currentUserService;
    private final SkillCatalog skillCatalog;
    private final JobMapper jobMapper;
    private final ApplicationMapper applicationMapper;
    private final MatchService matchService;

    @Transactional(readOnly = true)
    public PageResponse<JobDtos.JobSummaryResponse> listMyJobs(JobStatus status, String query, int page, int size) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Job> jobs = jobRepository.searchForRecruiter(recruiter.getId(), status, like(query), pageable);
        return PageResponse.from(jobs, job -> jobMapper.toSummary(job, applicationRepository.countByJobId(job.getId())));
    }

    @Transactional(readOnly = true)
    public JobDtos.JobDetailResponse getMyJob(Long jobId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        return jobMapper.toDetail(job, null, false, applicationRepository.countByJobId(job.getId()));
    }

    @Transactional
    public JobDtos.JobDetailResponse createJob(JobDtos.JobRequest request) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        validateRanges(request);
        Job job = new Job();
        job.setRecruiter(recruiter);
        job.setCompany(recruiter.getCompany());
        applyFields(job, request);
        if (job.getStatus() == JobStatus.OPEN) {
            job.setPostedAt(Instant.now());
        }
        job = jobRepository.save(job);
        return jobMapper.toDetail(job, null, false, 0);
    }

    @Transactional
    public JobDtos.JobDetailResponse updateJob(Long jobId, JobDtos.JobRequest request) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        validateRanges(request);

        Set<String> previousSkills = new HashSet<>(jobMapper.requiredSkillNames(job));
        applyFields(job, request);
        if (job.getStatus() == JobStatus.OPEN && job.getPostedAt() == null) {
            job.setPostedAt(Instant.now());
        }
        job = jobRepository.save(job);
        jobRepository.flush();

        Set<String> updatedSkills = new HashSet<>(jobMapper.requiredSkillNames(job));
        if (!previousSkills.equals(updatedSkills)) {
            matchService.recomputeForJob(job);
        }
        return jobMapper.toDetail(job, null, false, applicationRepository.countByJobId(job.getId()));
    }

    @Transactional
    public JobDtos.JobDetailResponse updateStatus(Long jobId, JobStatus status) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        job.setStatus(status);
        if (status == JobStatus.OPEN && job.getPostedAt() == null) {
            job.setPostedAt(Instant.now());
        }
        job = jobRepository.save(job);
        return jobMapper.toDetail(job, null, false, applicationRepository.countByJobId(job.getId()));
    }

    @Transactional
    public void deleteJob(Long jobId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        long applications = applicationRepository.countByJobId(jobId);
        if (applications > 0) {
            throw new ConflictException("This job has " + applications + " application"
                    + (applications == 1 ? "" : "s") + ". Close the job instead of deleting it so candidate history is preserved.");
        }
        jobRepository.delete(job);
    }

    @Transactional(readOnly = true)
    public PageResponse<ApplicationDtos.ApplicationResponse> listApplicants(
            Long jobId, ApplicationStatus status, BigDecimal minScore, String sort, int page, int size) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        requireOwnedJob(jobId, recruiter.getId());

        Sort sorting = switch (sort == null ? "newest" : sort.toLowerCase(Locale.ROOT)) {
            case "oldest" -> Sort.by(Sort.Direction.ASC, "appliedAt");
            case "score" -> Sort.by(Sort.Order.desc("matchResult.score"), Sort.Order.desc("appliedAt"));
            case "name" -> Sort.by(Sort.Direction.ASC, "candidate.user.fullName");
            default -> Sort.by(Sort.Direction.DESC, "appliedAt");
        };
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size), sorting);
        Page<Application> applications = applicationRepository.findApplicants(
                jobId, recruiter.getId(), status, minScore, pageable);
        return PageResponse.from(applications, applicationMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public ApplicationDtos.ApplicationResponse getApplication(Long applicationId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Application application = applicationRepository.findForRecruiter(applicationId, recruiter.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
        return applicationMapper.toResponse(application);
    }

    @Transactional
    public ApplicationDtos.ApplicationStatusUpdateResponse updateApplicationStatus(
            Long applicationId, ApplicationDtos.StatusUpdateRequest request) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Application application = applicationRepository.findForRecruiter(applicationId, recruiter.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
        if (request.status() == ApplicationStatus.WITHDRAWN) {
            throw new BadRequestException("Candidates withdraw their own applications. Choose another status.");
        }
        application.setStatus(request.status());
        if (request.recruiterNote() != null) {
            application.setRecruiterNote(request.recruiterNote().isBlank() ? null : request.recruiterNote().trim());
        }
        application = applicationRepository.save(application);
        return new ApplicationDtos.ApplicationStatusUpdateResponse(
                application.getId(), application.getStatus(), application.getRecruiterNote(), application.getUpdatedAt());
    }

    @Transactional(readOnly = true)
    public List<ApplicationDtos.ApplicationResponse> getRankings(Long jobId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        requireOwnedJob(jobId, recruiter.getId());
        return applicationRepository.findRankedApplicants(jobId, recruiter.getId())
                .stream().map(applicationMapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public JobDtos.JobSummaryResponse getJobOptions(Long jobId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        return jobMapper.toSummary(job, applicationRepository.countByJobId(jobId));
    }

    @Transactional(readOnly = true)
    public Map<String, Long> jobStatusCounts() {
        long recruiterId = currentUserService.recruiter().getId();
        Map<String, Long> counts = new LinkedHashMap<>();
        for (JobStatus status : JobStatus.values()) {
            counts.put(status.name(), jobRepository.countByRecruiterIdAndStatus(recruiterId, status));
        }
        return counts;
    }

    private void applyFields(Job job, JobDtos.JobRequest request) {
        job.setTitle(request.title().trim());
        job.setDescription(request.description().trim());
        job.setResponsibilities(trimToNull(request.responsibilities()));
        job.setQualifications(trimToNull(request.qualifications()));
        job.setLocation(request.location().trim());
        job.setEmploymentType(request.employmentType());
        job.setWorkMode(request.workMode());
        job.setMinExperience(request.minExperience() == null ? BigDecimal.ZERO : request.minExperience());
        job.setMaxExperience(request.maxExperience());
        job.setSalaryMin(request.salaryMin());
        job.setSalaryMax(request.salaryMax());
        job.setCurrency(request.currency() == null || request.currency().isBlank()
                ? "USD" : request.currency().toUpperCase(Locale.ROOT));
        job.setStatus(request.status());
        job.setClosingDate(request.closingDate());
        job.setRequiredSkills(resolveSkills(request.requiredSkills()));
        if (job.getStatus() == JobStatus.DRAFT && job.getPostedAt() != null && job.getId() == null) {
            job.setPostedAt(null);
        }
    }

    private Set<Skill> resolveSkills(List<String> requested) {
        List<String> cleaned = requested.stream()
                .filter(value -> value != null && !value.isBlank())
                .map(String::trim)
                .distinct()
                .toList();
        List<String> canonicalNames = new java.util.ArrayList<>();
        for (String value : cleaned) {
            String canonical = skillCatalog.canonicalName(value);
            if (canonical == null) {
                throw new BadRequestException("'" + value + "' is not in the skill catalog. Choose a listed skill.");
            }
            if (!canonicalNames.contains(canonical)) {
                canonicalNames.add(canonical);
            }
        }
        if (canonicalNames.isEmpty()) {
            throw new BadRequestException("Add at least one required skill.");
        }
        Map<String, Skill> existing = new LinkedHashMap<>();
        for (Skill skill : skillRepository.findByNameIn(canonicalNames)) {
            existing.put(skill.getName().toLowerCase(Locale.ROOT), skill);
        }
        Set<Skill> result = new LinkedHashSet<>();
        canonicalNames.stream()
                .sorted(Comparator.naturalOrder())
                .forEach(name -> {
                    Skill skill = existing.get(name.toLowerCase(Locale.ROOT));
                    if (skill == null) {
                        skill = skillRepository.save(new Skill(name, skillCatalog.categoryOf(name)));
                        existing.put(name.toLowerCase(Locale.ROOT), skill);
                    }
                    result.add(skill);
                });
        return result;
    }

    private void validateRanges(JobDtos.JobRequest request) {
        if (request.maxExperience() != null && request.minExperience() != null
                && request.maxExperience().compareTo(request.minExperience()) < 0) {
            throw new BadRequestException("Maximum experience cannot be less than minimum experience.");
        }
        if (request.salaryMin() != null && request.salaryMax() != null
                && request.salaryMax().compareTo(request.salaryMin()) < 0) {
            throw new BadRequestException("Maximum salary cannot be less than minimum salary.");
        }
        if (request.closingDate() != null && request.closingDate().isBefore(LocalDate.now())
                && request.status() == JobStatus.OPEN) {
            throw new BadRequestException("An open job needs a closing date in the future (or no closing date).");
        }
    }

    private Job requireOwnedJob(Long jobId, Long recruiterId) {
        return jobRepository.findByIdAndRecruiterId(jobId, recruiterId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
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

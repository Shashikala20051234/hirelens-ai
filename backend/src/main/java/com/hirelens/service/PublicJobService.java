package com.hirelens.service;

import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.Role;
import com.hirelens.entity.WorkMode;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.JobMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.CompanyRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class PublicJobService {

    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;
    private final JobMapper jobMapper;

    @Transactional(readOnly = true)
    public DashboardDtos.PublicStatsResponse stats() {
        return new DashboardDtos.PublicStatsResponse(
                jobRepository.countOpenActive(),
                companyRepository.count(),
                userRepository.countByRoleAndActiveTrue(Role.CANDIDATE),
                applicationRepository.count());
    }

    @Transactional(readOnly = true)
    public PageResponse<JobDtos.JobSummaryResponse> browseJobs(String query, String location,
                                                               EmploymentType employmentType,
                                                               WorkMode workMode, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.min(50, Math.max(1, size)),
                Sort.by(Sort.Order.desc("postedAt"), Sort.Order.desc("createdAt")));
        Page<Job> jobs = jobRepository.searchPublic(JobStatus.OPEN, like(query), like(location),
                employmentType, workMode, pageable);
        return PageResponse.from(jobs, jobMapper::toSummary);
    }

    @Transactional(readOnly = true)
    public JobDtos.JobDetailResponse getJob(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .filter(found -> found.getStatus() == JobStatus.OPEN)
                .orElseThrow(() -> new ResourceNotFoundException("This job is not open or no longer exists."));
        if (job.getClosingDate() != null && job.getClosingDate().isBefore(LocalDate.now())) {
            throw new ResourceNotFoundException("This job is no longer accepting applications.");
        }
        return jobMapper.toDetail(job, null, false, 0);
    }

    private String like(String value) {
        return value == null || value.isBlank() ? null : "%" + value.trim().toLowerCase(Locale.ROOT) + "%";
    }
}

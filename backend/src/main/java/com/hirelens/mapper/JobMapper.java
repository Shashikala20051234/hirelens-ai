package com.hirelens.mapper;

import com.hirelens.dto.JobDtos;
import com.hirelens.entity.Job;
import com.hirelens.entity.Skill;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Comparator;

@Component
@RequiredArgsConstructor
public class JobMapper {

    private final ProfileMapper profileMapper;

    public JobDtos.JobSummaryResponse toSummary(Job job) {
        return toSummary(job, 0);
    }

    public JobDtos.JobSummaryResponse toSummary(Job job, long applicantCount) {
        return new JobDtos.JobSummaryResponse(
                job.getId(),
                job.getTitle(),
                job.getCompany().getName(),
                job.getCompany().getLogoUrl(),
                job.getLocation(),
                job.getEmploymentType(),
                job.getWorkMode(),
                job.getStatus(),
                job.getMinExperience(),
                job.getMaxExperience(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getCurrency(),
                job.getPostedAt(),
                job.getCreatedAt(),
                requiredSkillNames(job),
                applicantCount);
    }

    public JobDtos.JobDetailResponse toDetail(Job job, JobDtos.MatchDtos.MatchResponse match,
                                               boolean applied, long applicantCount) {
        return new JobDtos.JobDetailResponse(
                job.getId(),
                job.getTitle(),
                job.getDescription(),
                job.getResponsibilities(),
                job.getQualifications(),
                job.getCompany().getName(),
                job.getCompany().getLogoUrl(),
                profileMapper.toCompanyResponse(job.getCompany()),
                job.getRecruiter().getUser().getFullName(),
                job.getLocation(),
                job.getEmploymentType(),
                job.getWorkMode(),
                job.getStatus(),
                job.getMinExperience(),
                job.getMaxExperience(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getCurrency(),
                job.getClosingDate(),
                job.getPostedAt(),
                job.getCreatedAt(),
                requiredSkillNames(job),
                applicantCount,
                match,
                applied);
    }

    public java.util.List<String> requiredSkillNames(Job job) {
        return job.getRequiredSkills().stream()
                .map(Skill::getName)
                .sorted(Comparator.naturalOrder())
                .toList();
    }
}

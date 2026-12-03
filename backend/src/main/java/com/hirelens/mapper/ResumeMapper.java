package com.hirelens.mapper;

import com.hirelens.dto.ResumeDtos;
import com.hirelens.entity.Resume;
import com.hirelens.entity.Skill;
import org.springframework.stereotype.Component;

import java.util.Comparator;
import java.util.List;

@Component
public class ResumeMapper {

    public ResumeDtos.ResumeSummaryResponse toSummary(Resume resume) {
        return new ResumeDtos.ResumeSummaryResponse(
                resume.getId(),
                resume.getOriginalFilename(),
                resume.getContentType(),
                resume.getSizeBytes(),
                resume.isPrimaryResume(),
                resume.getAnalysisStatus(),
                skillNames(resume),
                resume.getEducationSummary(),
                resume.getExperienceSummary(),
                resume.getParsedAt(),
                resume.getCreatedAt());
    }

    public ResumeDtos.ResumeDetailResponse toDetail(Resume resume) {
        return new ResumeDtos.ResumeDetailResponse(
                resume.getId(),
                resume.getOriginalFilename(),
                resume.getContentType(),
                resume.getSizeBytes(),
                resume.isPrimaryResume(),
                resume.getAnalysisStatus(),
                resume.getErrorMessage(),
                skillNames(resume),
                resume.getEducationSummary(),
                resume.getExperienceSummary(),
                resume.getExtractedText(),
                resume.getParsedAt(),
                resume.getCreatedAt());
    }

    public List<String> skillNames(Resume resume) {
        return resume.getSkills().stream()
                .map(Skill::getName)
                .sorted(Comparator.naturalOrder())
                .toList();
    }
}

package com.hirelens.mapper;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.entity.Application;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.MatchResult;
import com.hirelens.entity.Skill;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Comparator;
import java.util.List;

@Component
@RequiredArgsConstructor
public class ApplicationMapper {

    private final JobMapper jobMapper;
    private final ResumeMapper resumeMapper;

    public ApplicationDtos.ApplicationResponse toResponse(Application application) {
        return toResponse(application, null);
    }

    public ApplicationDtos.ApplicationResponse toResponse(Application application,
                                                          JobDtos.MatchDtos.MatchResponse matchOverride) {
        List<String> candidateSkills = application.getResume().getSkills().stream()
                .map(Skill::getName)
                .sorted(Comparator.naturalOrder())
                .toList();
        CandidateProfile candidate = application.getCandidate();
        ApplicationDtos.CandidateSummary candidateSummary = new ApplicationDtos.CandidateSummary(
                candidate.getId(),
                candidate.getUser().getFullName(),
                candidate.getUser().getEmail(),
                candidate.getHeadline(),
                candidate.getBio(),
                candidate.getLocation(),
                candidate.getPhone(),
                candidate.getExperienceYears(),
                candidate.getEducationSummary(),
                candidate.getProfilePicturePath() != null,
                candidateSkills);

        JobDtos.MatchDtos.MatchResponse match = matchOverride != null
                ? matchOverride
                : toMatchResponse(application.getMatchResult(), jobMapper.requiredSkillNames(application.getJob()));

        return new ApplicationDtos.ApplicationResponse(
                application.getId(),
                application.getStatus(),
                application.getCoverLetter(),
                application.getRecruiterNote(),
                application.getAppliedAt(),
                application.getUpdatedAt(),
                jobMapper.toSummary(application.getJob()),
                candidateSummary,
                resumeMapper.toSummary(application.getResume()),
                match);
    }

    public JobDtos.MatchDtos.MatchResponse toMatchResponse(MatchResult result, List<String> requiredSkills) {
        if (result == null) {
            return null;
        }
        return new JobDtos.MatchDtos.MatchResponse(
                result.getScore(),
                requiredSkills,
                result.getMatchedSkills(),
                result.getMissingSkills(),
                result.getAdditionalSkills(),
                result.getSuggestedSkills(),
                result.getExplanation());
    }
}

package com.hirelens.service;

import com.hirelens.dto.JobDtos;
import com.hirelens.entity.Application;
import com.hirelens.entity.Job;
import com.hirelens.entity.MatchResult;
import com.hirelens.entity.Resume;
import com.hirelens.entity.Skill;
import com.hirelens.mapper.JobMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.service.intelligence.JobMatchingEngine;
import com.hirelens.service.intelligence.MatchAnalysis;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MatchService {

    private final JobMatchingEngine matchingEngine;
    private final ApplicationRepository applicationRepository;
    private final JobMapper jobMapper;

    @Transactional(readOnly = true)
    public MatchAnalysis analyse(Resume resume, Job job) {
        List<String> candidateSkills = resume == null ? List.of() : resume.getSkills().stream()
                .map(Skill::getName).toList();
        return analyse(candidateSkills, job);
    }

    @Transactional(readOnly = true)
    public MatchAnalysis analyse(List<String> candidateSkills, Job job) {
        List<String> required = job.getRequiredSkills().stream().map(Skill::getName).toList();
        return matchingEngine.analyse(candidateSkills, required);
    }

    public JobDtos.MatchDtos.MatchResponse analyseForResponse(Resume resume, Job job) {
        if (resume == null) {
            return null;
        }
        return JobDtos.MatchDtos.MatchResponse.from(analyse(resume, job));
    }

    @Transactional
    public MatchResult storeMatch(Application application, MatchAnalysis analysis) {
        MatchResult result = application.getMatchResult();
        if (result == null) {
            result = new MatchResult();
            result.setApplication(application);
            application.setMatchResult(result);
        }
        result.setScore(analysis.score());
        result.setMatchedSkills(analysis.matchedSkills());
        result.setMissingSkills(analysis.missingSkills());
        result.setAdditionalSkills(analysis.additionalSkills());
        result.setSuggestedSkills(analysis.suggestedSkills());
        result.setExplanation(analysis.explanation());
        result.setAnalyzedAt(Instant.now());
        applicationRepository.save(application);
        return result;
    }

    @Transactional
    public void recomputeForApplication(Application application) {
        storeMatch(application, analyse(application.getResume(), application.getJob()));
    }

    @Transactional
    public void recomputeForJob(Job job) {
        for (Application application : applicationRepository.findByJobId(job.getId())) {
            storeMatch(application, analyse(application.getResume(), job));
        }
    }

    /**
     * Recomputes every stored match result with the current engine. Used by the
     * development seed initializer and after any engine change.
     */
    @Transactional
    public int recomputeAllApplications() {
        int count = 0;
        for (Application application : applicationRepository.findAll()) {
            storeMatch(application, analyse(application.getResume(), application.getJob()));
            count++;
        }
        return count;
    }
}

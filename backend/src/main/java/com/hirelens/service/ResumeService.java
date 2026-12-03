package com.hirelens.service;

import com.hirelens.dto.ResumeDtos;
import com.hirelens.entity.AnalysisStatus;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Resume;
import com.hirelens.entity.Skill;
import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ConflictException;
import com.hirelens.exception.ForbiddenException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.ResumeMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.ResumeRepository;
import com.hirelens.repository.SkillRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.service.intelligence.ResumeInsights;
import com.hirelens.service.intelligence.ResumeInsightsParser;
import com.hirelens.service.intelligence.ResumeTextExtractionService;
import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.Instant;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class ResumeService {

    private final CurrentUserService currentUserService;
    private final ResumeRepository resumeRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final ApplicationRepository applicationRepository;
    private final SkillRepository skillRepository;
    private final FileStorageService fileStorageService;
    private final ResumeTextExtractionService textExtractionService;
    private final ResumeInsightsParser insightsParser;
    private final SkillCatalog skillCatalog;
    private final ResumeMapper resumeMapper;

    @Transactional(readOnly = true)
    public List<ResumeDtos.ResumeSummaryResponse> listResumes() {
        Long candidateId = currentUserService.candidate().getId();
        return resumeRepository.findByCandidateIdOrderByCreatedAtDesc(candidateId)
                .stream().map(resumeMapper::toSummary).toList();
    }

    @Transactional(readOnly = true)
    public ResumeDtos.ResumeDetailResponse getResume(Long resumeId) {
        Long candidateId = currentUserService.candidate().getId();
        return resumeMapper.toDetail(requireOwnedResume(resumeId, candidateId));
    }

    @Transactional
    public ResumeDtos.ResumeUploadResponse upload(MultipartFile file) {
        CandidateProfile candidate = currentUserService.candidate();
        FileStorageService.StoredFile stored = fileStorageService.storeResume(file, candidate.getId());

        boolean firstResume = resumeRepository.countByCandidateId(candidate.getId()) == 0;
        Resume resume = new Resume();
        resume.setCandidate(candidate);
        resume.setOriginalFilename(stored.originalFilename());
        resume.setStoredFilename(stored.storedFilename());
        resume.setContentType(stored.contentType());
        resume.setSizeBytes(stored.sizeBytes());
        resume.setPrimaryResume(firstResume);
        resume.setAnalysisStatus(AnalysisStatus.PENDING);
        resume = resumeRepository.save(resume);

        String parsingError = analyseResume(resume, candidate);
        resumeRepository.save(resume);
        candidateProfileRepository.save(candidate);

        if (parsingError != null) {
            return new ResumeDtos.ResumeUploadResponse(resumeMapper.toDetail(resume),
                    "The file was stored, but automated analysis failed: " + parsingError);
        }
        int skillCount = resume.getSkills().size();
        String message = skillCount == 0
                ? "Resume stored. No catalogued technical skills were detected — add details to the document or update your profile."
                : "Resume analysed. " + skillCount + " skill" + (skillCount == 1 ? "" : "s")
                        + " detected. Review the automated results for accuracy.";
        return new ResumeDtos.ResumeUploadResponse(resumeMapper.toDetail(resume), message);
    }

    @Transactional
    public ResumeDtos.ResumeDetailResponse reanalyze(Long resumeId) {
        CandidateProfile candidate = currentUserService.candidate();
        Resume resume = requireOwnedResume(resumeId, candidate.getId());
        resume.setAnalysisStatus(AnalysisStatus.PENDING);
        resume.setErrorMessage(null);
        analyseResume(resume, candidate);
        resumeRepository.save(resume);
        candidateProfileRepository.save(candidate);
        return resumeMapper.toDetail(resume);
    }

    @Transactional
    public ResumeDtos.ResumeSummaryResponse setPrimary(Long resumeId) {
        Long candidateId = currentUserService.candidate().getId();
        Resume resume = requireOwnedResume(resumeId, candidateId);
        for (Resume other : resumeRepository.findByCandidateIdAndPrimaryResumeTrue(candidateId)) {
            other.setPrimaryResume(false);
            resumeRepository.save(other);
        }
        resumeRepository.flush();
        resume.setPrimaryResume(true);
        return resumeMapper.toSummary(resumeRepository.save(resume));
    }

    @Transactional
    public void delete(Long resumeId) {
        Long candidateId = currentUserService.candidate().getId();
        Resume resume = requireOwnedResume(resumeId, candidateId);
        if (applicationRepository.existsByResumeId(resumeId)) {
            throw new ConflictException("This resume was submitted with an application and must be retained. "
                    + "Set another resume as primary instead.");
        }
        boolean wasPrimary = resume.isPrimaryResume();
        String storedFilename = resume.getStoredFilename();
        List<Resume> remaining = resumeRepository.findByCandidateIdOrderByCreatedAtDesc(candidateId)
                .stream().filter(item -> !item.getId().equals(resumeId)).toList();
        resumeRepository.delete(resume);
        resumeRepository.flush();
        if (wasPrimary && !remaining.isEmpty()) {
            Resume next = remaining.get(0);
            next.setPrimaryResume(true);
            resumeRepository.save(next);
        }
        fileStorageService.deleteQuietly(storedFilename);
    }

    @Transactional(readOnly = true)
    public ResumeDownload downloadForCandidate(Long resumeId) {
        Long candidateId = currentUserService.candidate().getId();
        Resume resume = requireOwnedResume(resumeId, candidateId);
        return buildDownload(resume);
    }

    @Transactional(readOnly = true)
    public ResumeDownload downloadForRecruiter(Long resumeId) {
        Long recruiterId = currentUserService.recruiter().getId();
        if (!applicationRepository.existsByResumeIdAndJobRecruiterId(resumeId, recruiterId)) {
            throw new ForbiddenException("You can only download resumes submitted to your own jobs.");
        }
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found."));
        return buildDownload(resume);
    }

    public record ResumeDownload(Resource resource, String filename, String contentType) {
    }

    private ResumeDownload buildDownload(Resume resume) {
        return new ResumeDownload(
                fileStorageService.load(resume.getStoredFilename()),
                resume.getOriginalFilename(),
                resume.getContentType());
    }

    /**
     * Returns an error message when analysis fails, otherwise null. The resume row is
     * retained either way so candidates can see and delete a failed upload.
     */
    private String analyseResume(Resume resume, CandidateProfile candidate) {
        try {
            byte[] content;
            Resource resource = fileStorageService.load(resume.getStoredFilename());
            try (var inputStream = resource.getInputStream()) {
                content = inputStream.readAllBytes();
            } catch (IOException ex) {
                throw new BadRequestException("The stored resume could not be read.");
            }
            String text = textExtractionService.extract(
                    resume.getOriginalFilename(), resume.getContentType(), content);
            ResumeInsights insights = insightsParser.parse(text);

            resume.setExtractedText(text.length() > 60000 ? text.substring(0, 60000) : text);
            resume.setEducationSummary(limit(insights.educationSummary(), 2000));
            resume.setExperienceSummary(limit(insights.experienceSummary(), 3000));
            resume.setSkills(resolveSkills(insights.skills()));
            resume.setAnalysisStatus(AnalysisStatus.PARSED);
            resume.setErrorMessage(null);
            resume.setParsedAt(Instant.now());

            boolean changed = false;
            if (candidate.getExperienceYears() == null && insights.experienceYears() != null) {
                candidate.setExperienceYears(insights.experienceYears());
                changed = true;
            }
            if (candidate.getEducationSummary() == null && insights.educationSummary() != null) {
                candidate.setEducationSummary(limit(insights.educationSummary(), 2000));
                changed = true;
            }
            if (changed) {
                candidateProfileRepository.save(candidate);
            }
            return null;
        } catch (RuntimeException ex) {
            resume.setAnalysisStatus(AnalysisStatus.FAILED);
            resume.setErrorMessage(limit(ex.getMessage(), 480));
            resume.setParsedAt(Instant.now());
            return ex.getMessage() == null ? "Unknown extraction error." : ex.getMessage();
        }
    }

    private Set<Skill> resolveSkills(Set<String> names) {
        Set<String> canonicalNames = new LinkedHashSet<>();
        for (String name : names) {
            String canonical = skillCatalog.canonicalName(name);
            if (canonical != null) {
                canonicalNames.add(canonical);
            }
        }
        if (canonicalNames.isEmpty()) {
            return new LinkedHashSet<>();
        }
        Map<String, Skill> existing = new HashMap<>();
        for (Skill skill : skillRepository.findByNameIn(canonicalNames)) {
            existing.put(skill.getName().toLowerCase(Locale.ROOT), skill);
        }
        Set<Skill> resolved = new LinkedHashSet<>();
        for (String name : canonicalNames) {
            Skill skill = existing.get(name.toLowerCase(Locale.ROOT));
            if (skill == null) {
                skill = skillRepository.save(new Skill(name, skillCatalog.categoryOf(name)));
                existing.put(name.toLowerCase(Locale.ROOT), skill);
            }
            resolved.add(skill);
        }
        return resolved;
    }

    private Resume requireOwnedResume(Long resumeId, Long candidateId) {
        return resumeRepository.findByIdAndCandidateId(resumeId, candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found."));
    }

    private String limit(String value, int max) {
        if (value == null) {
            return null;
        }
        return value.length() <= max ? value : value.substring(0, max);
    }
}

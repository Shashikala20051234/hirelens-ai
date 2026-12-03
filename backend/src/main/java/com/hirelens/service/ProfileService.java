package com.hirelens.service;

import com.hirelens.dto.ProfileDtos;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Company;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.User;
import com.hirelens.exception.ForbiddenException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.ProfileMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.RecruiterProfileRepository;
import com.hirelens.security.CurrentUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final CurrentUserService currentUserService;
    private final CandidateProfileRepository candidateProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final ApplicationRepository applicationRepository;
    private final FileStorageService fileStorageService;
    private final ProfileMapper profileMapper;

    @Transactional(readOnly = true)
    public ProfileDtos.CandidateProfileResponse getCandidateProfile() {
        return profileMapper.toCandidateResponse(currentUserService.candidate());
    }

    @Transactional
    public ProfileDtos.CandidateProfileResponse updateCandidateProfile(ProfileDtos.CandidateProfileRequest request) {
        CandidateProfile profile = currentUserService.candidate();
        User user = profile.getUser();
        user.setFullName(request.fullName().trim());
        profile.setHeadline(trimToNull(request.headline()));
        profile.setBio(trimToNull(request.bio()));
        profile.setLocation(trimToNull(request.location()));
        profile.setPhone(trimToNull(request.phone()));
        profile.setExperienceYears(request.experienceYears());
        profile.setEducationSummary(trimToNull(request.educationSummary()));
        candidateProfileRepository.save(profile);
        return profileMapper.toCandidateResponse(profile);
    }

    @Transactional
    public ProfileDtos.CandidateProfileResponse uploadPhoto(MultipartFile file) {
        CandidateProfile profile = currentUserService.candidate();
        FileStorageService.StoredFile stored = fileStorageService.storeAvatar(file, profile.getId());
        String previous = profile.getProfilePicturePath();
        profile.setProfilePicturePath(stored.storedFilename());
        candidateProfileRepository.save(profile);
        fileStorageService.deleteQuietly(previous);
        return profileMapper.toCandidateResponse(profile);
    }

    @Transactional(readOnly = true)
    public CandidatePhoto loadCandidatePhoto() {
        CandidateProfile profile = currentUserService.candidate();
        return buildPhoto(profile);
    }

    @Transactional(readOnly = true)
    public CandidatePhoto loadCandidatePhotoForRecruiter(Long candidateId) {
        Long recruiterId = currentUserService.recruiter().getId();
        if (!applicationRepository.existsByCandidateIdAndJobRecruiterId(candidateId, recruiterId)) {
            throw new ForbiddenException("You can only view candidates who applied to your jobs.");
        }
        CandidateProfile profile = candidateProfileRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found."));
        return buildPhoto(profile);
    }

    @Transactional(readOnly = true)
    public ProfileDtos.RecruiterProfileResponse getRecruiterProfile() {
        return profileMapper.toRecruiterResponse(currentUserService.recruiter());
    }

    @Transactional
    public ProfileDtos.RecruiterProfileResponse updateRecruiterProfile(ProfileDtos.RecruiterProfileRequest request) {
        RecruiterProfile profile = currentUserService.recruiter();
        profile.getUser().setFullName(request.fullName().trim());
        profile.setJobTitle(trimToNull(request.jobTitle()));
        profile.setPhone(trimToNull(request.phone()));

        Company company = profile.getCompany();
        company.setName(request.companyName().trim());
        company.setWebsite(trimToNull(request.website()));
        company.setIndustry(trimToNull(request.industry()));
        company.setCompanySize(trimToNull(request.companySize()));
        company.setLocation(trimToNull(request.location()));
        company.setDescription(trimToNull(request.description()));
        company.setLogoUrl(trimToNull(request.logoUrl()));
        recruiterProfileRepository.save(profile);
        return profileMapper.toRecruiterResponse(profile);
    }

    public record CandidatePhoto(Resource resource, String contentType) {
    }

    private CandidatePhoto buildPhoto(CandidateProfile profile) {
        if (profile.getProfilePicturePath() == null || profile.getProfilePicturePath().isBlank()) {
            throw new ResourceNotFoundException("This candidate has not uploaded a profile photo.");
        }
        Resource resource = fileStorageService.load(profile.getProfilePicturePath());
        String contentType = fileStorageService.contentTypeFor(
                fileStorageService.extensionOf(profile.getProfilePicturePath().toLowerCase(Locale.ROOT)));
        return new CandidatePhoto(resource, contentType);
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}

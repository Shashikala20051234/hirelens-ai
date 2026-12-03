package com.hirelens.mapper;

import com.hirelens.dto.AuthDtos;
import com.hirelens.dto.ProfileDtos;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Company;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.User;
import org.springframework.stereotype.Component;

@Component
public class ProfileMapper {

    public ProfileDtos.CandidateProfileResponse toCandidateResponse(CandidateProfile profile) {
        User user = profile.getUser();
        return new ProfileDtos.CandidateProfileResponse(
                profile.getId(),
                user.getFullName(),
                user.getEmail(),
                profile.getHeadline(),
                profile.getBio(),
                profile.getLocation(),
                profile.getPhone(),
                profile.getExperienceYears(),
                profile.getEducationSummary(),
                profile.getProfilePicturePath() != null,
                profile.getCreatedAt());
    }

    public ProfileDtos.RecruiterProfileResponse toRecruiterResponse(RecruiterProfile profile) {
        User user = profile.getUser();
        return new ProfileDtos.RecruiterProfileResponse(
                profile.getId(),
                user.getFullName(),
                user.getEmail(),
                profile.getJobTitle(),
                profile.getPhone(),
                toCompanyResponse(profile.getCompany()));
    }

    public ProfileDtos.CompanyResponse toCompanyResponse(Company company) {
        if (company == null) {
            return null;
        }
        return new ProfileDtos.CompanyResponse(
                company.getId(),
                company.getName(),
                company.getWebsite(),
                company.getIndustry(),
                company.getCompanySize(),
                company.getLocation(),
                company.getDescription(),
                company.getLogoUrl());
    }

    public AuthDtos.UserSummary toUserSummary(User user) {
        return new AuthDtos.UserSummary(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.isActive(),
                user.getCreatedAt());
    }
}

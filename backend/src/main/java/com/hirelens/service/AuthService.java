package com.hirelens.service;

import com.hirelens.dto.AuthDtos;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Company;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.Role;
import com.hirelens.entity.User;
import com.hirelens.exception.ConflictException;
import com.hirelens.mapper.ProfileMapper;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.CompanyRepository;
import com.hirelens.repository.RecruiterProfileRepository;
import com.hirelens.repository.UserRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.security.JwtService;
import com.hirelens.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final ProfileMapper profileMapper;
    private final CurrentUserService currentUserService;

    @Transactional
    public AuthDtos.AuthResponse registerCandidate(AuthDtos.CandidateRegisterRequest request) {
        String email = normalizeEmail(request.email());
        ensureEmailAvailable(email);

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.CANDIDATE);
        user = userRepository.save(user);

        CandidateProfile profile = new CandidateProfile();
        profile.setUser(user);
        profile.setHeadline(trimToNull(request.headline()));
        profile.setLocation(trimToNull(request.location()));
        candidateProfileRepository.save(profile);

        return authResponse(user);
    }

    @Transactional
    public AuthDtos.AuthResponse registerRecruiter(AuthDtos.RecruiterRegisterRequest request) {
        String email = normalizeEmail(request.email());
        ensureEmailAvailable(email);

        Company company = new Company();
        company.setName(request.companyName().trim());
        company.setWebsite(trimToNull(request.companyWebsite()));
        company.setIndustry(trimToNull(request.companyIndustry()));
        company.setLocation(trimToNull(request.companyLocation()));
        company = companyRepository.save(company);

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.RECRUITER);
        user = userRepository.save(user);

        RecruiterProfile profile = new RecruiterProfile();
        profile.setUser(user);
        profile.setCompany(company);
        profile.setJobTitle(trimToNull(request.jobTitle()));
        recruiterProfileRepository.save(profile);

        return authResponse(user);
    }

    @Transactional(readOnly = true)
    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizeEmail(request.email()), request.password()));
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        return authResponse(principal);
    }

    @Transactional(readOnly = true)
    public AuthDtos.UserSummary me() {
        return profileMapper.toUserSummary(currentUserService.user());
    }

    private AuthDtos.AuthResponse authResponse(User user) {
        return authResponse(UserPrincipal.from(user));
    }

    private AuthDtos.AuthResponse authResponse(UserPrincipal principal) {
        String token = jwtService.generateToken(principal);
        AuthDtos.UserSummary summary = new AuthDtos.UserSummary(
                principal.getId(), principal.getFullName(), principal.getEmail(),
                principal.getRole(), principal.isActive(), null);
        return new AuthDtos.AuthResponse(token, "Bearer", jwtService.getExpirationMs(), summary);
    }

    private void ensureEmailAvailable(String email) {
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("An account with that email already exists.");
        }
    }

    private String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase(Locale.ROOT);
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}

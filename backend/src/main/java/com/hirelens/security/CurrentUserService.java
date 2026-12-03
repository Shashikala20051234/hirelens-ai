package com.hirelens.security;

import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.User;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.exception.UnauthorizedException;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.RecruiterProfileRepository;
import com.hirelens.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CurrentUserService {

    private final UserRepository userRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;

    public UserPrincipal principal() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof UserPrincipal principal)) {
            throw new UnauthorizedException("Authentication is required.");
        }
        return principal;
    }

    @Transactional(readOnly = true)
    public User user() {
        return userRepository.findById(principal().getId())
                .orElseThrow(() -> new UnauthorizedException("Your account could not be found."));
    }

    @Transactional(readOnly = true)
    public CandidateProfile candidate() {
        return candidateProfileRepository.findByUserId(principal().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Candidate profile not found."));
    }

    @Transactional(readOnly = true)
    public RecruiterProfile recruiter() {
        return recruiterProfileRepository.findByUserId(principal().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));
    }
}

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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private CandidateProfileRepository candidateProfileRepository;
    @Mock private RecruiterProfileRepository recruiterProfileRepository;
    @Mock private CompanyRepository companyRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private JwtService jwtService;
    @Mock private AuthenticationManager authenticationManager;
    @Mock private ProfileMapper profileMapper;
    @Mock private CurrentUserService currentUserService;

    @InjectMocks private AuthService authService;

    @Captor private ArgumentCaptor<User> userCaptor;
    @Captor private ArgumentCaptor<CandidateProfile> candidateProfileCaptor;
    @Captor private ArgumentCaptor<RecruiterProfile> recruiterProfileCaptor;

    @BeforeEach
    void stubTokenCreation() {
        lenient().when(passwordEncoder.encode(any())).thenReturn("bcrypt-hash");
        lenient().when(jwtService.generateToken(any(UserPrincipal.class))).thenReturn("signed.jwt.token");
        lenient().when(jwtService.getExpirationMs()).thenReturn(3_600_000L);
        lenient().when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        lenient().when(companyRepository.save(any(Company.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
    }

    @Test
    @DisplayName("candidate registration normalises email, hashes the password and creates a profile")
    void registersCandidate() {
        when(userRepository.existsByEmailIgnoreCase("ananya@example.com")).thenReturn(false);

        AuthDtos.AuthResponse response = authService.registerCandidate(new AuthDtos.CandidateRegisterRequest(
                "  Ananya Rao ", " Ananya@Example.com ", "sup3rsecret", "Backend engineer", "Bengaluru"));

        assertThat(response.token()).isEqualTo("signed.jwt.token");
        assertThat(response.tokenType()).isEqualTo("Bearer");
        assertThat(response.user().role()).isEqualTo(Role.CANDIDATE);
        assertThat(response.user().email()).isEqualTo("ananya@example.com");

        verify(userRepository).save(userCaptor.capture());
        User saved = userCaptor.getValue();
        assertThat(saved.getFullName()).isEqualTo("Ananya Rao");
        assertThat(saved.getEmail()).isEqualTo("ananya@example.com");
        assertThat(saved.getPasswordHash()).isEqualTo("bcrypt-hash");
        assertThat(saved.getRole()).isEqualTo(Role.CANDIDATE);

        verify(candidateProfileRepository).save(candidateProfileCaptor.capture());
        CandidateProfile profile = candidateProfileCaptor.getValue();
        assertThat(profile.getUser()).isSameAs(saved);
        assertThat(profile.getHeadline()).isEqualTo("Backend engineer");
        assertThat(profile.getLocation()).isEqualTo("Bengaluru");
    }

    @Test
    @DisplayName("duplicate email registration is refused before any record is written")
    void rejectsDuplicateEmail() {
        when(userRepository.existsByEmailIgnoreCase("ananya@example.com")).thenReturn(true);

        assertThatThrownBy(() -> authService.registerCandidate(new AuthDtos.CandidateRegisterRequest(
                "Ananya Rao", "ananya@example.com", "sup3rsecret", null, null)))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("already exists");

        verify(userRepository, never()).save(any());
        verify(candidateProfileRepository, never()).save(any());
    }

    @Test
    @DisplayName("recruiter registration creates an owned company and recruiter profile")
    void registersRecruiter() {
        when(userRepository.existsByEmailIgnoreCase("meera@example.com")).thenReturn(false);

        AuthDtos.AuthResponse response = authService.registerRecruiter(new AuthDtos.RecruiterRegisterRequest(
                "Meera Sharma", "Meera@Example.com", "sup3rsecret", "Acme Systems",
                "https://acme.example", "Software", "Pune", "Talent Partner"));

        assertThat(response.user().role()).isEqualTo(Role.RECRUITER);
        verify(companyRepository).save(any(Company.class));
        verify(recruiterProfileRepository).save(recruiterProfileCaptor.capture());
        assertThat(recruiterProfileCaptor.getValue().getJobTitle()).isEqualTo("Talent Partner");
        assertThat(recruiterProfileCaptor.getValue().getCompany()).isNotNull();
    }

    @Test
    @DisplayName("login delegates to the authentication manager and issues a token for the principal")
    void logsInThroughAuthenticationManager() {
        UserPrincipal principal = new UserPrincipal(
                5L, "Ananya Rao", "ananya@example.com", "bcrypt-hash", Role.CANDIDATE, true);
        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class)))
                .thenReturn(new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities()));

        AuthDtos.AuthResponse response = authService.login(
                new AuthDtos.LoginRequest(" Ananya@Example.com ", "sup3rsecret"));

        assertThat(response.token()).isEqualTo("signed.jwt.token");
        assertThat(response.user().id()).isEqualTo(5L);
        assertThat(response.user().role()).isEqualTo(Role.CANDIDATE);
        assertThat(response.user().email()).isEqualTo("ananya@example.com");
    }

    @Test
    @DisplayName("failed authentication propagates instead of issuing a token")
    void propagatesAuthenticationFailure() {
        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class)))
                .thenThrow(new org.springframework.security.authentication.BadCredentialsException("Bad credentials"));

        assertThatThrownBy(() -> authService.login(new AuthDtos.LoginRequest("ananya@example.com", "wrong")))
                .isInstanceOf(org.springframework.security.authentication.BadCredentialsException.class);
        verify(jwtService, never()).generateToken(any(UserPrincipal.class));
    }
}

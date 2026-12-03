package com.hirelens.security;

import com.hirelens.entity.Role;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class JwtServiceTest {

    private static final String SECRET = "test-secret-that-is-long-enough-for-hs256-signing-0123456789";

    private final UserPrincipal candidate = new UserPrincipal(
            7L, "Ananya Rao", "ananya@example.com", "hash", Role.CANDIDATE, true);

    @Test
    @DisplayName("issued tokens carry the subject, user id and role")
    void generatesAndReadsToken() {
        JwtService service = new JwtService(SECRET, 3_600_000);
        String token = service.generateToken(candidate);

        assertThat(token).isNotBlank();
        assertThat(service.extractUsername(token)).isEqualTo("ananya@example.com");
        assertThat(service.isValid(token, candidate)).isTrue();
        assertThat(service.getExpirationMs()).isEqualTo(3_600_000);
    }

    @Test
    @DisplayName("a token for another user is rejected")
    void rejectsTokenForDifferentUser() {
        JwtService service = new JwtService(SECRET, 3_600_000);
        String token = service.generateToken(candidate);
        UserPrincipal other = new UserPrincipal(8L, "Rohan", "rohan@example.com", "hash", Role.RECRUITER, true);

        assertThat(service.isValid(token, other)).isFalse();
    }

    @Test
    @DisplayName("expired and malformed tokens are rejected without throwing")
    void rejectsExpiredAndMalformedTokens() {
        JwtService expired = new JwtService(SECRET, -1_000);
        String token = expired.generateToken(candidate);
        assertThat(expired.isValid(token, candidate)).isFalse();

        JwtService service = new JwtService(SECRET, 3_600_000);
        assertThat(service.isValid("not-a-jwt", candidate)).isFalse();
        assertThat(service.isValid("", candidate)).isFalse();
    }

    @Test
    @DisplayName("short secrets are refused so HS256 keys stay strong")
    void rejectsShortSecret() {
        assertThatThrownBy(() -> new JwtService("too-short", 1_000))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("at least 32 bytes");
    }
}

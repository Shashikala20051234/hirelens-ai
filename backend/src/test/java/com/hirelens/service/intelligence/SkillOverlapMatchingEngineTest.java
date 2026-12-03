package com.hirelens.service.intelligence;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class SkillOverlapMatchingEngineTest {

    private final SkillOverlapMatchingEngine engine = new SkillOverlapMatchingEngine();

    @Test
    @DisplayName("score is matched required skills / total required skills x 100")
    void calculatesExactOverlapPercentage() {
        MatchAnalysis analysis = engine.analyse(
                List.of("Java", "Spring Boot", "PostgreSQL", "React"),
                List.of("Java", "Spring Boot", "Kafka", "Docker", "PostgreSQL", "Kubernetes"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("50.0"));
        assertThat(analysis.matchedSkills()).containsExactly("Java", "PostgreSQL", "Spring Boot");
        assertThat(analysis.missingSkills()).containsExactly("Docker", "Kafka", "Kubernetes");
        assertThat(analysis.requiredSkills()).hasSize(6);
        assertThat(analysis.suggestedSkills()).containsExactly("Docker", "Kafka", "Kubernetes");
    }

    @Test
    @DisplayName("a full overlap scores 100.0 with no missing skills")
    void scoresFullOverlapAsHundred() {
        MatchAnalysis analysis = engine.analyse(
                List.of("Java", "Spring Boot", "AWS", "SQL"),
                List.of("java", "spring boot", "aws"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("100.0"));
        assertThat(analysis.missingSkills()).isEmpty();
        assertThat(analysis.explanation()).contains("Every listed requirement");
    }

    @Test
    @DisplayName("no overlap scores 0.0 and keeps every requirement missing")
    void scoresZeroWithoutOverlap() {
        MatchAnalysis analysis = engine.analyse(
                List.of("Figma", "Sketch"),
                List.of("Java", "Kotlin"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("0.0"));
        assertThat(analysis.matchedSkills()).isEmpty();
        assertThat(analysis.missingSkills()).containsExactly("Java", "Kotlin");
    }

    @Test
    @DisplayName("additional skills are reported but never inflate the score")
    void additionalSkillsDoNotChangeScore() {
        MatchAnalysis analysis = engine.analyse(
                List.of("Java", "Rust", "Go", "Kubernetes", "Terraform"),
                List.of("Java", "Spring Boot"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("50.0"));
        assertThat(analysis.additionalSkills())
                .containsExactly("Go", "Kubernetes", "Rust", "Terraform");
    }

    @Test
    @DisplayName("duplicate skills are de-duplicated and compared case-insensitively")
    void normalisesDuplicatesAndCase() {
        MatchAnalysis analysis = engine.analyse(
                List.of("JAVA", "java ", "spring boot"),
                List.of("Java", "JAVA", "Spring Boot"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("100.0"));
        assertThat(analysis.requiredSkills()).hasSize(2);
        assertThat(analysis.matchedSkills()).hasSize(2);
    }

    @Test
    @DisplayName("a job without required skills scores zero and explains why")
    void handlesNoRequiredSkills() {
        MatchAnalysis analysis = engine.analyse(List.of("Java"), List.of());

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("0.0"));
        assertThat(analysis.explanation()).contains("no required skills");
        assertThat(analysis.requiredSkills()).isEmpty();
    }

    @Test
    @DisplayName("null and blank skill inputs are tolerated")
    void toleratesNullInputs() {
        MatchAnalysis analysis = engine.analyse(null, java.util.Arrays.asList("Java", " ", null));

        assertThat(analysis.requiredSkills()).containsExactly("Java");
        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("0.0"));
    }
}

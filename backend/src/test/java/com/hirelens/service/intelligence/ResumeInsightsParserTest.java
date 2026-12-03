package com.hirelens.service.intelligence;

import com.hirelens.util.SkillCatalog;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

class ResumeInsightsParserTest {

    private final ResumeInsightsParser parser = new ResumeInsightsParser(new SkillCatalog());

    @Test
    @DisplayName("parses skills, education, experience lines and years of experience")
    void parsesRealisticResume() {
        String resume = """
                Ananya Rao
                Senior Backend Engineer

                Summary
                6 years of experience building distributed systems with Java and Spring Boot.

                Experience
                Senior Backend Engineer, Northstar — 2021 - Present
                Built services with PostgreSQL, Kafka and Docker.

                Education
                B.Tech in Computer Science, IIT Bombay, 2018
                """;

        ResumeInsights insights = parser.parse(resume);

        assertThat(insights.skills()).contains("Java", "Spring Boot", "PostgreSQL", "Kafka", "Docker");
        assertThat(insights.experienceYears()).isEqualByComparingTo(new BigDecimal("6"));
        assertThat(insights.educationSummary()).containsIgnoringCase("B.Tech");
        assertThat(insights.experienceSummary()).containsIgnoringCase("Engineer");
    }

    @Test
    @DisplayName("extractYears reads the larger of forward and reversed phrasings")
    void readsYearsOfExperience() {
        assertThat(parser.extractYears("3 years of experience in testing"))
                .isEqualByComparingTo(new BigDecimal("3"));
        assertThat(parser.extractYears("Experience of 8 years in backend engineering"))
                .isEqualByComparingTo(new BigDecimal("8"));
        assertThat(parser.extractYears("6 years experience, previously 2 years"))
                .isEqualByComparingTo(new BigDecimal("6"));
        assertThat(parser.extractYears("No experience mentioned")).isNull();
        assertThat(parser.extractYears(null)).isNull();
    }

    @Test
    @DisplayName("blank resumes yield empty insights rather than failing")
    void handlesBlankResume() {
        ResumeInsights insights = parser.parse("   ");

        assertThat(insights.skills()).isEmpty();
        assertThat(insights.educationSummary()).isNull();
        assertThat(insights.experienceSummary()).isNull();
        assertThat(insights.experienceYears()).isNull();
    }
}

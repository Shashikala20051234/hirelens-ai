package com.hirelens.util;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class SkillCatalogTest {

    private final SkillCatalog catalog = new SkillCatalog();

    @Test
    @DisplayName("aliases resolve to their canonical skill name")
    void resolvesAliases() {
        assertThat(catalog.canonicalName("postgres")).isEqualTo("PostgreSQL");
        assertThat(catalog.canonicalName("nodejs")).isEqualTo("Node.js");
        assertThat(catalog.canonicalName("springboot")).isEqualTo("Spring Boot");
        assertThat(catalog.canonicalName("  ReactJS ")).isEqualTo("React");
        assertThat(catalog.canonicalName("not-a-real-skill")).isNull();
    }

    @Test
    @DisplayName("extraction finds canonical skills in resume text")
    void extractsSkillsFromText() {
        String resume = """
                Senior Software Engineer
                Built REST services with Java, Spring Boot and PostgreSQL.
                Front end delivered with React and TypeScript.
                Deployed with Docker and Kubernetes on AWS.
                """;

        Set<String> skills = catalog.extract(resume);

        assertThat(skills).contains("Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Docker", "Kubernetes", "AWS");
    }

    @Test
    @DisplayName("token boundaries prevent Java matching inside JavaScript")
    void respectsTokenBoundaries() {
        Set<String> skills = catalog.extract("Built a JavaScript frontend with Node.js.");

        assertThat(skills).contains("JavaScript", "Node.js");
        assertThat(skills).doesNotContain("Java");
    }

    @Test
    @DisplayName("blank text produces no skills instead of throwing")
    void handlesBlankText() {
        assertThat(catalog.extract(null)).isEmpty();
        assertThat(catalog.extract("   ")).isEmpty();
    }

    @Test
    @DisplayName("every catalog skill exposes a category and a learning resource")
    void catalogEntriesAreComplete() {
        assertThat(catalog.all()).isNotEmpty();
        assertThat(catalog.all()).allSatisfy(definition -> {
            assertThat(definition.name()).isNotBlank();
            assertThat(definition.category()).isNotBlank();
            assertThat(definition.learningResource()).isNotBlank();
        });
        assertThat(catalog.categoryOf("Java")).isEqualTo("Programming Language");
        assertThat(catalog.learningResource("Java")).isNotBlank();
    }
}

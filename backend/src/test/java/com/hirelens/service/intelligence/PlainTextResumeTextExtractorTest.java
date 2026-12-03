package com.hirelens.service.intelligence;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class PlainTextResumeTextExtractorTest {

    private final PlainTextResumeTextExtractor extractor = new PlainTextResumeTextExtractor();

    @Test
    @DisplayName("supports text/plain content types and .txt filenames")
    void supportsPlainText() {
        assertThat(extractor.supports("resume.txt", "text/plain;charset=UTF-8")).isTrue();
        assertThat(extractor.supports("RESUME.TXT", null)).isTrue();
        assertThat(extractor.supports("resume.pdf", "application/pdf")).isFalse();
        assertThat(extractor.supports(null, null)).isFalse();
    }

    @Test
    @DisplayName("decodes UTF-8 text as-is")
    void readsUtf8Content() {
        String text = "Java, Spring Boot, PostgreSQL and React.\nB.Tech in Computer Science.";
        assertThat(extractor.extract(text.getBytes(StandardCharsets.UTF_8))).isEqualTo(text);
    }

    @Test
    @DisplayName("rejects empty files with an actionable message")
    void rejectsEmptyFile() {
        assertThatThrownBy(() -> extractor.extract(new byte[0]))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("empty");
        assertThatThrownBy(() -> extractor.extract(null))
                .isInstanceOf(IllegalStateException.class);
    }
}

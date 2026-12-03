package com.hirelens.service.intelligence;

import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

/**
 * Fallback extractor for plain-text resumes.
 *
 * <p>New uploads are restricted to PDF and DOCX by
 * {@code FileStorageService}. This extractor exists so seeded demo resumes and
 * previously stored text fixtures can still be re-analysed deterministically.</p>
 */
@Component
public class PlainTextResumeTextExtractor implements ResumeTextExtractor {

    private static final int MAX_CHARS = 2_000_000;

    @Override
    public boolean supports(String filename, String contentType) {
        String type = contentType == null ? "" : contentType.toLowerCase(Locale.ROOT);
        String name = filename == null ? "" : filename.toLowerCase(Locale.ROOT);
        return type.startsWith("text/plain") || name.endsWith(".txt");
    }

    @Override
    public String extract(byte[] content) {
        if (content == null || content.length == 0) {
            throw new IllegalStateException("The resume file is empty.");
        }
        String text = new String(content, StandardCharsets.UTF_8);
        return text.length() > MAX_CHARS ? text.substring(0, MAX_CHARS) : text;
    }
}

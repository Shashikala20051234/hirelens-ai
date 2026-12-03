package com.hirelens.service.intelligence;

import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Deterministic resume insight extraction. Skills come from {@link SkillCatalog};
 * education and experience are detected with transparent regular expressions.
 * Results are intentionally labelled as automated and requiring human verification.
 */
@Component
@RequiredArgsConstructor
public class ResumeInsightsParser {

    private final SkillCatalog skillCatalog;

    private static final Pattern DEGREE = Pattern.compile(
            "(?i)\\b(b\\.?\\s?tech|bachelor(?:'?s)?(?:\\s+of\\s+[a-z ]{2,30})?|master(?:'?s)?(?:\\s+of\\s+[a-z ]{2,30})?|"
                    + "m\\.?\\s?tech|mba|b\\.?\\s?e\\.?|b\\.?\\s?sc|m\\.?\\s?sc|ph\\.?\\s?d|doctorate|diploma|"
                    + "associate(?:'?s)?\\s+degree)\\b");

    private static final Pattern YEARS_EXPERIENCE = Pattern.compile(
            "(?i)\\b(\\d{1,2}(?:\\.\\d)?)\\s*\\+?\\s*(?:years?|yrs?)(?:\\s+of)?"
                    + "(?:\\s+(?:professional|relevant|industry|hands-on|total))?\\s+(?:experience|exp)\\b");

    private static final Pattern EXPERIENCE_REVERSED = Pattern.compile(
            "(?i)\\b(?:experience|exp)(?:\\s+of)?\\s*(\\d{1,2}(?:\\.\\d)?)\\s*\\+?\\s*(?:years?|yrs?)\\b");

    private static final Pattern DATE_RANGE = Pattern.compile(
            "(?i)(?:19|20)\\d{2}\\s*(?:-|–|—|to)\\s*((?:19|20)\\d{2}|present|current)");

    private static final Pattern ROLE_LINE = Pattern.compile(
            "(?i)\\b(engineer|developer|analyst|designer|manager|consultant|architect|intern|scientist|"
                    + "specialist|lead|administrator|programmer|researcher)\\b");

    public ResumeInsights parse(String text) {
        Set<String> skills = skillCatalog.extract(text);
        return new ResumeInsights(
                skills,
                extractEducation(text),
                extractExperienceSummary(text),
                extractYears(text));
    }

    private String extractEducation(String text) {
        if (text == null || text.isBlank()) {
            return null;
        }
        List<String> matches = new ArrayList<>();
        for (String rawLine : text.split("\\R")) {
            String line = rawLine.trim();
            if (line.isEmpty() || line.length() > 400) {
                continue;
            }
            Matcher matcher = DEGREE.matcher(line);
            if (matcher.find()) {
                String value = line.replaceAll("\\s+", " ").trim();
                if (!matches.contains(value)) {
                    matches.add(value);
                }
            }
            if (matches.size() >= 4) {
                break;
            }
        }
        if (matches.isEmpty()) {
            String section = sectionAfterHeading(text, "education", 4);
            if (section != null) {
                return section;
            }
            return null;
        }
        return String.join(" • ", matches);
    }

    private String extractExperienceSummary(String text) {
        if (text == null || text.isBlank()) {
            return null;
        }
        List<String> lines = new ArrayList<>();
        for (String rawLine : text.split("\\R")) {
            String line = rawLine.replaceAll("\\s+", " ").trim();
            if (line.isEmpty() || line.length() > 240) {
                continue;
            }
            if (DATE_RANGE.matcher(line).find() || ROLE_LINE.matcher(line).find()) {
                if (!lines.contains(line)) {
                    lines.add(line);
                }
            }
            if (lines.size() >= 6) {
                break;
            }
        }
        return lines.isEmpty() ? null : String.join(" • ", lines);
    }

    public BigDecimal extractYears(String text) {
        if (text == null) {
            return null;
        }
        BigDecimal max = null;
        for (Pattern pattern : List.of(YEARS_EXPERIENCE, EXPERIENCE_REVERSED)) {
            Matcher matcher = pattern.matcher(text);
            while (matcher.find()) {
                try {
                    BigDecimal value = new BigDecimal(matcher.group(1));
                    if (value.compareTo(BigDecimal.valueOf(60)) <= 0 && (max == null || value.compareTo(max) > 0)) {
                        max = value;
                    }
                } catch (NumberFormatException ignored) {
                    // Ignore malformed numeric fragments.
                }
            }
        }
        return max;
    }

    private String sectionAfterHeading(String text, String heading, int maxLines) {
        String[] lines = text.split("\\R");
        int start = -1;
        for (int i = 0; i < lines.length; i++) {
            String normalized = lines[i].trim().toLowerCase().replaceAll("[:\\s]+$", "");
            if (normalized.equals(heading) || normalized.equals(heading + " details")) {
                start = i + 1;
                break;
            }
        }
        if (start < 0) {
            return null;
        }
        LinkedHashSet<String> values = new LinkedHashSet<>();
        for (int i = start; i < lines.length && values.size() < maxLines; i++) {
            String line = lines[i].trim();
            if (line.isEmpty()) {
                if (!values.isEmpty()) {
                    break;
                }
                continue;
            }
            values.add(line);
        }
        return values.isEmpty() ? null : String.join(" • ", values);
    }
}

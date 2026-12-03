package com.hirelens.service.intelligence;

import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Collection;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;

/**
 * Transparent skill-overlap matching.
 *
 * Matching score = (matched required skills / total required skills) x 100.
 * All required skills carry equal weight. No randomness and no hidden model.
 */
@Component
public class SkillOverlapMatchingEngine implements JobMatchingEngine {

    @Override
    public MatchAnalysis analyse(Collection<String> candidateSkills, Collection<String> requiredSkills) {
        TreeSet<String> required = normalise(requiredSkills);
        TreeSet<String> candidate = normalise(candidateSkills);

        TreeSet<String> matched = new TreeSet<>(required);
        matched.retainAll(candidate);

        TreeSet<String> missing = new TreeSet<>(required);
        missing.removeAll(candidate);

        TreeSet<String> additional = new TreeSet<>(candidate);
        additional.removeAll(required);

        BigDecimal score = required.isEmpty()
                ? BigDecimal.ZERO.setScale(1, RoundingMode.HALF_UP)
                : BigDecimal.valueOf(matched.size() * 100.0 / required.size())
                        .setScale(1, RoundingMode.HALF_UP);

        String explanation = buildExplanation(required.size(), matched.size(), missing.size(), score);

        return new MatchAnalysis(
                score,
                List.copyOf(required),
                List.copyOf(matched),
                List.copyOf(missing),
                List.copyOf(additional),
                List.copyOf(missing),
                explanation);
    }

    private String buildExplanation(int requiredCount, int matchedCount, int missingCount, BigDecimal score) {
        if (requiredCount == 0) {
            return "This job has no required skills defined, so a compatibility score cannot be calculated.";
        }
        String base = "%d of %d required skills matched (%s%%). "
                .formatted(matchedCount, requiredCount, score.stripTrailingZeros().toPlainString());
        if (missingCount == 0) {
            return base + "Every listed requirement appears in the resume. Scores are automated and should be verified by a human reviewer.";
        }
        return base + missingCount + " required skill" + (missingCount == 1 ? " is" : "s are")
                + " missing from the resume. This is a rule-based signal, not a hiring decision; review the full profile before acting.";
    }

    private TreeSet<String> normalise(Collection<String> values) {
        TreeSet<String> result = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);
        if (values == null) {
            return result;
        }
        for (String value : values) {
            if (value != null && !value.isBlank()) {
                result.add(value.trim());
            }
        }
        return result;
    }
}

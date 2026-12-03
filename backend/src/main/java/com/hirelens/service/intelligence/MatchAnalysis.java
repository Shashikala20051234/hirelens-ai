package com.hirelens.service.intelligence;

import java.math.BigDecimal;
import java.util.List;

public record MatchAnalysis(
        BigDecimal score,
        List<String> requiredSkills,
        List<String> matchedSkills,
        List<String> missingSkills,
        List<String> additionalSkills,
        List<String> suggestedSkills,
        String explanation
) {
}

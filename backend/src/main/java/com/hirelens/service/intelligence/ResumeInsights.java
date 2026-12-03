package com.hirelens.service.intelligence;

import java.math.BigDecimal;
import java.util.Set;

public record ResumeInsights(
        Set<String> skills,
        String educationSummary,
        String experienceSummary,
        BigDecimal experienceYears
) {
}

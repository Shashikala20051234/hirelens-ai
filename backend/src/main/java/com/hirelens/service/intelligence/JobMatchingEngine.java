package com.hirelens.service.intelligence;

import java.util.Collection;

/**
 * Extension point for matching strategies. A future semantic or vector-based
 * implementation can replace the overlap implementation without changing callers.
 */
public interface JobMatchingEngine {

    MatchAnalysis analyse(Collection<String> candidateSkills, Collection<String> requiredSkills);
}

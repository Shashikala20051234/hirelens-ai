package com.hirelens.dto;

public final class SkillDtos {

    private SkillDtos() {
    }

    public record SkillResponse(
            Long id,
            String name,
            String category,
            String learningResource
    ) {
    }

    public record SkillDemandResponse(
            String skill,
            String category,
            long demand,
            String learningResource,
            boolean hasSkill
    ) {
    }
}

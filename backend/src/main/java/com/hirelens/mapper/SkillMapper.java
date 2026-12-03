package com.hirelens.mapper;

import com.hirelens.dto.SkillDtos;
import com.hirelens.entity.Skill;
import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SkillMapper {

    private final SkillCatalog skillCatalog;

    public SkillDtos.SkillResponse toResponse(Skill skill) {
        return new SkillDtos.SkillResponse(
                skill.getId(),
                skill.getName(),
                skill.getCategory(),
                skillCatalog.learningResource(skill.getName()));
    }
}
